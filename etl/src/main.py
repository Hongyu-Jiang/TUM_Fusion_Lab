"""
ETL Pipeline Orchestration
Coordinates all data ingestion pipelines for the FusionLab project
"""

import os
import sys
import logging
import time
from typing import List, Tuple, Callable
from pathlib import Path

# Add src to path for imports
sys.path.insert(0, str(Path(__file__).parent))

from dotenv import load_dotenv

# Load environment variables
load_dotenv()

logger = logging.getLogger(__name__)


class ETLOrchestrator:
    """
    Orchestrates ETL pipeline execution with error handling and reporting.
    """
    
    def __init__(self, fail_fast: bool = False):
        """
        Initialize orchestrator.
        
        Args:
            fail_fast: If True, stop on first failure. If False, continue with remaining pipelines.
        """
        self.fail_fast = fail_fast
        self.results: List[Tuple[str, bool, float, str]] = []
        
        self.neo4j_uri = os.getenv("NEO4J_URI")
        self.neo4j_user = os.getenv("NEO4J_USER")
        self.neo4j_password = os.getenv("NEO4J_PASSWORD")
        
        if not all([self.neo4j_uri, self.neo4j_user, self.neo4j_password]):
            raise ValueError("Missing required Neo4j environment variables (NEO4J_URI, NEO4J_USER, NEO4J_PASSWORD)")
    
    def run_pipeline(self, name: str, pipeline_func: Callable) -> bool:
        """Execute a single pipeline with error handling and timing."""
        logger.info(f"Starting: {name}")
        start_time = time.time()
        success = False
        error_msg = ""
        
        try:
            pipeline_func()
            success = True
            elapsed = time.time() - start_time
            logger.info(f"[OK] {name} completed in {elapsed:.2f}s")
        except FileNotFoundError as e:
            elapsed = time.time() - start_time
            error_msg = f"File not found: {e}"
            logger.warning(f"[SKIP] {name} skipped: {error_msg}")
            success = True  # Treat missing files as non-critical
        except Exception as e:
            elapsed = time.time() - start_time
            error_msg = str(e)
            logger.error(f"[FAIL] {name} failed: {error_msg}", exc_info=True)
        
        self.results.append((name, success, elapsed, error_msg))
        return success
    
    def execute_all(self) -> bool:
        """Execute all ETL pipelines in sequence."""
        overall_start = time.time()
        logger.info("=== ETL PIPELINE ORCHESTRATION ===")
        
        if not self._run_bim_pipeline() and self.fail_fast:
            return False
        if not self._run_document_pipeline() and self.fail_fast:
            return False
        if not self._run_gis_pipeline() and self.fail_fast:
            return False
        
        self._print_summary(time.time() - overall_start)
        return all(success for _, success, _, _ in self.results)
    
    def _run_ifc_ingestion(self, version: str, ifc_path: str, reset: bool):
        """Generic IFC ingestion with version control."""
        from ingest_bim import IfcNeo4jExtractor
        
        if not Path(ifc_path).exists():
            raise FileNotFoundError(f"IFC file not found: {ifc_path}")
        
        extractor = IfcNeo4jExtractor(
            self.neo4j_uri,
            self.neo4j_user,
            self.neo4j_password,
            model_version=version
        )
        try:
            extractor.reset_database(reset=reset)
            extractor.execute(ifc_path)
        finally:
            extractor.close()
    
    def _run_version_linking(self):
        """Link as-built and proposed versions."""
        from link_versions import link_versions

        csv_path = Path(__file__).parent.parent.parent / "data/mappings/mapping_table.csv"
        if not csv_path.exists():
            raise FileNotFoundError(f"Mapping table not found: {csv_path}")

        link_versions(str(csv_path))

    def _run_room_info_extraction(self, version: str, ifc_path: str):
        """Extract room info CSV for a single model version."""
        from extract_room_info import RoomInfoExtractor

        if not Path(ifc_path).exists():
            raise FileNotFoundError(f"IFC file not found: {ifc_path}")

        output_path = str(
            Path(__file__).parent.parent.parent
            / f"data/raw_docs/room_info_{version}.csv"
        )

        extractor = RoomInfoExtractor()
        extractor.execute(ifc_path, output_path, version)

    def _run_project_info_ingestion(self, version: str, md_path: str):
        """Write project intro markdown + embedding onto the shared Project node."""
        from ingest_project_info import ProjectInfoIngester

        if not Path(md_path).exists():
            raise FileNotFoundError(f"Project intro markdown not found: {md_path}")

        openrouter_api_key = os.getenv("OPENROUTER_API_KEY")
        if not openrouter_api_key:
            raise ValueError("Missing OPENROUTER_API_KEY environment variable")

        ingester = ProjectInfoIngester(self.neo4j_uri, self.neo4j_user, self.neo4j_password, openrouter_api_key)
        try:
            ingester.execute(md_path, version)
        finally:
            ingester.close()

    def _run_room_info_ingestion(self, version: str, csv_path: str):
        """Ingest room info CSV into Neo4j Space nodes with embeddings."""
        from ingest_room_info import RoomInfoIngester

        if not Path(csv_path).exists():
            raise FileNotFoundError(f"Room info CSV not found: {csv_path}")

        openrouter_api_key = os.getenv("OPENROUTER_API_KEY")
        if not openrouter_api_key:
            raise ValueError("Missing OPENROUTER_API_KEY environment variable")

        ingester = RoomInfoIngester(self.neo4j_uri, self.neo4j_user, self.neo4j_password, openrouter_api_key)
        try:
            ingester.execute(csv_path, version)
        finally:
            ingester.close()

    def _run_compose_enrichment(self, csv_base: Path):
        """Compose enrichment_info paragraphs for both model versions."""
        from compose_enrichment import process_csv

        ab_csv = csv_base / "room_info_as-built.csv"
        pr_csv = csv_base / "room_info_proposed.csv"
        if ab_csv.exists():
            process_csv(ab_csv, "as-built")
        if pr_csv.exists():
            process_csv(pr_csv, "proposed")

    def _run_project_info_pipeline(self) -> bool:
        """Run project intro markdown ingestion for both versions."""
        docs_base = Path(__file__).parent.parent.parent / "data/raw_docs"
        success = True

        ok = self.run_pipeline(
            "Project Info Ingestion (As-Built)",
            lambda: self._run_project_info_ingestion("as-built", str(docs_base / "as_built_intro.md"))
        )
        success = success and ok

        ok = self.run_pipeline(
            "Project Info Ingestion (Proposed)",
            lambda: self._run_project_info_ingestion("proposed", str(docs_base / "proposed_design_intro.md"))
        )
        success = success and ok
        return success

    def _run_room_info_pipeline(self) -> bool:
        """Run room-info extraction and ingestion for both model versions."""
        as_built_path = os.getenv("IFC_AS_BUILT_PATH")
        proposed_path = os.getenv("IFC_PROPOSED_PATH")

        if not as_built_path and not proposed_path:
            logger.warning("No IFC paths configured (IFC_AS_BUILT_PATH / IFC_PROPOSED_PATH); skipping room-info extraction")
            return True

        success = True
        if as_built_path:
            ok = self.run_pipeline(
                "Room Info Extraction (As-Built)",
                lambda: self._run_room_info_extraction("as-built", as_built_path)
            )
            success = success and ok
        if proposed_path:
            ok = self.run_pipeline(
                "Room Info Extraction (Proposed)",
                lambda: self._run_room_info_extraction("proposed", proposed_path)
            )
            success = success and ok

        # Compose enrichment paragraphs (must run after extraction, before ingestion)
        csv_base = Path(__file__).parent.parent.parent / "data/raw_docs"
        ok = self.run_pipeline(
            "Compose Enrichment Info",
            lambda: self._run_compose_enrichment(csv_base)
        )
        success = success and ok

        # Ingestion: embed info text and MERGE onto Space nodes
        ab_csv = csv_base / "room_info_as-built.csv"
        pr_csv = csv_base / "room_info_proposed.csv"

        if ab_csv.exists():
            ok = self.run_pipeline(
                "Room Info Ingestion (As-Built)",
                lambda: self._run_room_info_ingestion("as-built", str(ab_csv))
            )
            success = success and ok
        if pr_csv.exists():
            ok = self.run_pipeline(
                "Room Info Ingestion (Proposed)",
                lambda: self._run_room_info_ingestion("proposed", str(pr_csv))
            )
            success = success and ok

        return success

    def _run_bim_pipeline(self) -> bool:
        """Run BIM ingestion pipeline for both As-Built and Proposed models."""
        as_built_path = os.getenv("IFC_AS_BUILT_PATH")
        if not as_built_path:
            raise ValueError("Missing IFC_AS_BUILT_PATH environment variable")

        proposed_path = os.getenv("IFC_PROPOSED_PATH")
        if not proposed_path:
            raise ValueError("Missing IFC_PROPOSED_PATH environment variable")
        
        success_as_built = self.run_pipeline(
            "BIM Ingestion (As-Built -> Neo4j)",
            lambda: self._run_ifc_ingestion("as-built", as_built_path, reset=True)
        )
        
        if not success_as_built and self.fail_fast:
            return False
        
        success_proposed = self.run_pipeline(
            "BIM Ingestion (Proposed -> Neo4j)",
            lambda: self._run_ifc_ingestion("proposed", proposed_path, reset=False)
        )
        
        if not (success_as_built and success_proposed):
            return False
        
        # Link versions
        success_link = self.run_pipeline(
            "Version Linking (As-Built <-> Proposed)",
            self._run_version_linking
        )

        # Room info extraction
        success_room_ab = self.run_pipeline(
            "Room Info Extraction (As-Built)",
            lambda: self._run_room_info_extraction("as-built", as_built_path)
        )
        success_room_pr = self.run_pipeline(
            "Room Info Extraction (Proposed)",
            lambda: self._run_room_info_extraction("proposed", proposed_path)
        )

        # Compose enrichment paragraphs (must run after extraction, before ingestion)
        csv_base = Path(__file__).parent.parent.parent / "data/raw_docs"
        success_enrich = self.run_pipeline(
            "Compose Enrichment Info",
            lambda: self._run_compose_enrichment(csv_base)
        )

        # Room info ingestion (embed + MERGE onto Space nodes)
        success_ri_ab = self.run_pipeline(
            "Room Info Ingestion (As-Built)",
            lambda: self._run_room_info_ingestion("as-built", str(csv_base / "room_info_as-built.csv"))
        )
        success_ri_pr = self.run_pipeline(
            "Room Info Ingestion (Proposed)",
            lambda: self._run_room_info_ingestion("proposed", str(csv_base / "room_info_proposed.csv"))
        )

        # Project intro markdown -> Project node (full text + embedding)
        docs_base = Path(__file__).parent.parent.parent / "data/raw_docs"
        success_pi_ab = self.run_pipeline(
            "Project Info Ingestion (As-Built)",
            lambda: self._run_project_info_ingestion("as-built", str(docs_base / "as_built_intro.md"))
        )
        success_pi_pr = self.run_pipeline(
            "Project Info Ingestion (Proposed)",
            lambda: self._run_project_info_ingestion("proposed", str(docs_base / "proposed_design_intro.md"))
        )

        return (success_as_built and success_proposed and success_link
                and success_room_ab and success_room_pr and success_enrich
                and success_ri_ab and success_ri_pr
                and success_pi_ab and success_pi_pr)
    
    def _run_document_pipeline(self) -> bool:
        """Run document indexing pipeline."""
        def run():
            from ingest_docs import DocumentIndexer
            
            docs_dir = Path(os.getenv("DOCS_DIR", "./data/raw_docs"))
            if not docs_dir.exists():
                raise FileNotFoundError(f"Documents directory not found: {docs_dir}")
            
            supported_files = list(docs_dir.glob("*.txt")) + list(docs_dir.glob("*.md")) + list(docs_dir.glob("*.pdf"))
            if not supported_files:
                raise FileNotFoundError(f"No supported documents found in {docs_dir} (looking for .txt, .md, .pdf)")
            
            openrouter_api_key = os.getenv("OPENROUTER_API_KEY")
            if not openrouter_api_key:
                raise ValueError("Missing OPENROUTER_API_KEY environment variable")
            
            indexer = DocumentIndexer(self.neo4j_uri, self.neo4j_user, self.neo4j_password, openrouter_api_key)
            try:
                indexer.execute(
                    docs_directory=str(docs_dir),
                    project_version=os.getenv("DOCUMENT_PROJECT_VERSION", "As-Built")
                )
            finally:
                indexer.close()
        
        return self.run_pipeline("Document Indexing (Docs -> Neo4j Vector Store)", run)
    
    def _run_gis_pipeline(self) -> bool:
        """Run GIS data ingestion pipeline."""
        def run():
            from ingest_gis import main as ingest_gis_main
            ingest_gis_main()
            
        return self.run_pipeline("GIS Ingestion (GeoJSON -> PostGIS)", run)
    
    def _print_summary(self, total_elapsed: float):
        """Print execution summary."""
        logger.info("\n=== EXECUTION SUMMARY ===")
        for name, success, elapsed, error in self.results:
            status = "[OK]" if success else "[FAIL]"
            logger.info(f"{status:<6} {name:<45} {elapsed:>6.2f}s")
            if error and not success:
                logger.info(f"  Error: {error}")
        
        success_count = sum(1 for _, success, _, _ in self.results if success)
        total_count = len(self.results)
        
        logger.info(f"\nTotal: {success_count}/{total_count} successful in {total_elapsed:.2f}s")
        
        if success_count != total_count:
            logger.warning(f"{total_count - success_count} pipeline(s) failed")


def main():
    """Main entry point for ETL orchestration."""
    import argparse
    
    logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
    
    parser = argparse.ArgumentParser(description='ETL Pipeline Orchestration')
    parser.add_argument('--fail-fast', action='store_true', help='Stop on first failure')
    parser.add_argument('--only', choices=['bim', 'docs', 'gis', 'room-info', 'project-info'], help='Run only specified pipeline')
    args = parser.parse_args()

    orchestrator = ETLOrchestrator(fail_fast=args.fail_fast)

    if args.only:
        start_time = time.time()
        if args.only == 'bim':
            success = orchestrator._run_bim_pipeline()
        elif args.only == 'gis':
            success = orchestrator._run_gis_pipeline()
        elif args.only == 'room-info':
            success = orchestrator._run_room_info_pipeline()
        elif args.only == 'project-info':
            success = orchestrator._run_project_info_pipeline()
        else:  # docs
            success = orchestrator._run_document_pipeline()
        orchestrator._print_summary(time.time() - start_time)
    else:
        success = orchestrator.execute_all()
    
    sys.exit(0 if success else 1)


if __name__ == "__main__":
    main()

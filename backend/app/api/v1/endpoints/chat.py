import logging

from fastapi import APIRouter, HTTPException

from app.schemas.chat import (
    ChatRequest, ChatResponse,
    VectorSearchRequest, VectorSearchResponse,
    GISQueryRequest, GISQueryResponse,
    OrchestratorRequest, OrchestratorResponse
)
from app.services.tools.graph_db import graph_service
from app.services.tools.vector_store import vector_service
from app.services.tools.gis_db import postgis_service
from app.services.orchestrator import orchestrator

router = APIRouter()
logger = logging.getLogger(__name__)

# Generic error message for client responses
INTERNAL_ERROR_MSG = "An error occurred while processing your request. Please try again."


def handle_query_error(error: Exception, endpoint: str) -> HTTPException:
    """Log error details and return safe error response."""
    logger.error(f"{endpoint} error: {error}", exc_info=True)
    return HTTPException(status_code=500, detail=INTERNAL_ERROR_MSG)


@router.post("/graph-query", response_model=ChatResponse)
async def graph_query(request: ChatRequest):
    """
    Graph database query endpoint for IFC/BIM model data.
    Queries Neo4j for elements, relationships, spatial data, and navigation.
    """
    try:
        logger.info(f"Graph query: {request.question}")
        result = graph_service.query(request.question)

        return ChatResponse(
            answer=result['answer'],
            cypher_query=result['query'],
            context=result['result']
        )
    except Exception as e:
        raise handle_query_error(e, "Graph query")


@router.post("/vector-query", response_model=VectorSearchResponse)
async def vector_query(request: VectorSearchRequest):
    """
    Vector search endpoint for project documentation.
    Performs semantic search for history, context, and design intent.
    """
    try:
        logger.info(f"Vector query: {request.question}")
        result = vector_service.query(question=request.question)

        return VectorSearchResponse(
            answer=result['answer'],
            context=result.get('context', [])
        )
    except Exception as e:
        raise handle_query_error(e, "Vector query")


@router.post("/gis-query", response_model=GISQueryResponse)
async def gis_query(request: GISQueryRequest):
    """
    GIS query endpoint for urban environmental analysis.
    Queries PostGIS for noise, NDVI, transport, and solar data.
    """
    try:
        logger.info(f"GIS query: {request.question}")
        result = postgis_service.query(question=request.question)

        return GISQueryResponse(
            answer=result['answer'],
            sql_query=result.get('query'),
            gml_ids=result.get('guids', []),
            analysis_types=result.get('analysis_types', []),
            context=result.get('result', [])
        )
    except Exception as e:
        raise handle_query_error(e, "GIS query")


@router.post("/orchestrator-query", response_model=OrchestratorResponse)
async def orchestrator_query(request: OrchestratorRequest):
    """
    Intelligent orchestrator that automatically selects the best tool for each query.
    Routes to vector, graph, or GIS search with LLM synthesis.
    """
    try:
        logger.info(f"Orchestrator query: {request.question}, Context ID: {request.selected_id}")
        result = orchestrator.query(
            question=request.question,
            selected_id=request.selected_id
        )

        return OrchestratorResponse(
            answer=result.get('answer'),
            highlighted_guids=result.get('highlighted_guids', []),
            tool_used=result.get('tool_used'),
            cypher_query=result.get('cypher_query'),
            sql_query=result.get('sql_query'),
            analysis_types=result.get('analysis_types'),
            context=result.get('context', []),
            metadata=result.get('metadata')
        )
    except Exception as e:
        raise handle_query_error(e, "Orchestrator")
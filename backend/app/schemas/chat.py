from pydantic import BaseModel
from typing import List, Optional, Any, Dict

# =================================================================
# SHARED REQUEST MODEL
# =================================================================

class QueryRequest(BaseModel):
    """Unified request model for all query endpoints."""
    question: str

# =================================================================
# ORCHESTRATOR SCHEMAS (Primary)
# =================================================================

class OrchestratorRequest(QueryRequest):
    """Request model for the orchestrator, supporting optional context ID."""
    selected_id: Optional[str] = None  # e.g., gml_id selected by user in 3D viewer for context

class OrchestratorResponse(BaseModel):
    """Response from the orchestrator with multi-tool results."""
    answer: str
    highlighted_guids: List[str] = []
    tool_used: str  # "vector", "graph", "gis", or "multi"
    cypher_query: Optional[str] = None
    sql_query: Optional[str] = None
    analysis_types: Optional[List[str]] = None
    context: Any = []
    metadata: Optional[Dict[str, Any]] = None

# =================================================================
# GRAPH/VECTOR SCHEMAS
# =================================================================

ChatRequest = QueryRequest  # Alias for backward compatibility
VectorSearchRequest = QueryRequest  # Alias for backward compatibility

class ChatResponse(BaseModel):
    """Response from graph query endpoint."""
    answer: str
    cypher_query: Optional[str] = None
    context: List[Any] = []

class VectorSearchResponse(BaseModel):
    """Response from vector search endpoint."""
    answer: str
    context: List[Any] = []

# =================================================================
# GIS SCHEMAS (Urban Environmental Analysis)
# =================================================================

GISQueryRequest = QueryRequest  # Alias for backward compatibility

class GISQueryResponse(BaseModel):
    """Response from GIS query endpoint."""
    answer: str
    sql_query: Optional[str] = None
    gml_ids: List[str] = []
    analysis_types: List[str] = []
    context: List[Any] = []
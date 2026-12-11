# Python 3.11 slim base image
FROM python:3.11-slim

# Install uv for fast dependency management
COPY --from=ghcr.io/astral-sh/uv:latest /uv /usr/local/bin/uv

# Set working directory
WORKDIR /app

# Copy dependency files (leverage Docker cache layers)
COPY pyproject.toml uv.lock ./

# Install dependencies using uv (frozen lockfile for reproducibility)
RUN uv sync --frozen --no-dev

# Copy ETL scripts
COPY . .

# Run ETL pipeline orchestrator
CMD ["uv", "run", "python", "src/main.py"]

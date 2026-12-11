"""Retry utility for service initialization with exponential backoff."""

import time
import logging
from typing import Callable, TypeVar, Optional

logger = logging.getLogger(__name__)

T = TypeVar('T')


def retry_with_backoff(
    func: Callable[[], T],
    max_retries: int = 5,
    base_delay: float = 1.0,
    service_name: str = "Service"
) -> T:
    """
    Execute a function with exponential backoff retry logic.

    Args:
        func: The function to execute
        max_retries: Maximum number of retry attempts
        base_delay: Base delay in seconds (doubles each retry)
        service_name: Name of the service for logging

    Returns:
        The result of the function if successful

    Raises:
        RuntimeError: If all retry attempts fail
    """
    last_error: Optional[Exception] = None

    for attempt in range(max_retries):
        try:
            return func()
        except Exception as e:
            last_error = e
            if attempt < max_retries - 1:
                delay = base_delay * (2 ** attempt)
                logger.warning(
                    f"{service_name}: Attempt {attempt + 1}/{max_retries} failed, "
                    f"retrying in {delay}s: {e}"
                )
                time.sleep(delay)

    raise RuntimeError(
        f"{service_name}: Failed after {max_retries} attempts: {last_error}"
    )


class RetryMixin:
    """Mixin class providing retry initialization pattern for services."""

    MAX_RETRIES: int = 5
    BASE_DELAY: float = 1.0
    SERVICE_NAME: str = "Service"

    _initialized: bool = False

    def _ensure_initialized(self) -> None:
        """Lazy initialization with exponential backoff retry."""
        if self._initialized:
            return

        def init_func() -> None:
            self._initialize()
            self._initialized = True

        retry_with_backoff(
            init_func,
            max_retries=self.MAX_RETRIES,
            base_delay=self.BASE_DELAY,
            service_name=self.SERVICE_NAME
        )

    def _initialize(self) -> None:
        """Initialize the service. Override in subclasses."""
        raise NotImplementedError("Subclasses must implement _initialize()")

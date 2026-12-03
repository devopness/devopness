"""
Devopness API Python SDK - Painless essential DevOps to everyone
"""

from typing import Any
from urllib.parse import urlencode

__all__ = [
    "parse_query_string",
]


QueryStringParam = Any


def parse_query_string(in_params: dict[str, QueryStringParam]) -> str:
    """
    Returns the query string from the given query parameters.

    Args:
        in_params (dict[str, QueryStringParam]): The query parameters.

    Returns:
        str: The query string.
    """
    out_params: dict[str, QueryStringParam] = {}

    for key, value in in_params.items():
        if _is_empty(value):
            continue

        if key == "filter":
            parsed_value = _parse_filter_query_string(value)
            out_params.update(parsed_value)

            continue

        out_params[key] = _to_query_value(value)

    return urlencode(out_params)


def _parse_filter_query_string(
    filter_param: QueryStringParam,
) -> dict[str, QueryStringParam]:
    """
    Returns the query string from the given filter parameters.

    Args:
        filter_param (QueryStringParam): The filter parameters.

    Returns:
        dict[str, QueryStringParam]: The filter query string parameters.
    """
    out_params: dict[str, QueryStringParam] = {}

    for key, value in dict(filter_param).items():
        if _is_empty(value):
            continue

        filter_key = f"filter[{key}]"
        filter_value = _to_query_value(value)

        out_params[filter_key] = filter_value

    return out_params


def _to_query_value(value: QueryStringParam) -> str:
    """
    Returns the string form of a query parameter value.

    Booleans are lowercased to match the API contract and the JavaScript SDK.

    Args:
        value (QueryStringParam): The query parameter value.

    Returns:
        str: The serialized value.
    """
    if isinstance(value, bool):
        return "true" if value else "false"

    return str(value)


def _is_empty(value: QueryStringParam) -> bool:
    """Return whether a query parameter value should be omitted."""
    return (
        value is None
        or value == ""  # ruff: ignore[compare-to-empty-string]
        or value == []
        or value == {}
    )

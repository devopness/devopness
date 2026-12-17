"""
Devopness API Python SDK - Painless essential DevOps to everyone
"""

import json
from dataclasses import dataclass
from typing import Any, Generic, TypeVar, cast, get_args, get_origin
from urllib.parse import parse_qs, urlparse
from warnings import warn

import httpx
from pydantic import ValidationError

from devopness.base import DevopnessBaseModel
from devopness.client_state import DEVOPNESS_CLIENT_STATE_EXTENSION_KEY

__all__ = ["DevopnessResponse", "Pagination"]

T = TypeVar("T")


@dataclass(frozen=True)
class Pagination:
    """Pagination metadata extracted from an API response."""

    current_page: int
    per_page: int | None
    page_count: int
    has_more_items: bool


class _OpaqueResponseData(dict[str, Any]):  # ruff:ignore[subclass-builtin]
    """Opaque wrapper for response payloads that fail model validation."""

    def __getattr__(self, key: str) -> Any:  # ruff:ignore[any-type]
        try:
            return self[key]
        except KeyError as e:
            raise AttributeError(key) from e

    def to_dict(self) -> dict[str, Any]:
        return dict(self)


class DevopnessResponse(Generic[T]):
    """
    Represents a typed API response from the Devopness API.

    Attributes:
        status (int): HTTP status code of the response.
        data (T): Parsed response body, optionally deserialized into a model.
        page_count (int): Deprecated, use ``pagination.page_count`` instead.
                          Total number of pages if pagination headers
                          are present.
        action_id (Optional[int]): Action ID extracted from the
                                   response headers (if available).
        pagination (Pagination): Pagination metadata parsed from the
                                 response Link header and request.
    """

    status: int
    data: T
    page_count: int
    """Deprecated: use `pagination.page_count` instead."""

    action_id: int | None
    pagination: Pagination
    _config: object | None

    def __init__(
        self,
        response: httpx.Response,
        model_cls: type[DevopnessBaseModel] | type | None = None,
    ) -> None:
        """
        Initialize an DevopnessResponse object from an httpx.Response.

        Args:
            response (httpx.Response): The HTTP response to wrap.
            model_cls (Optional[Union[type[DevopnessBaseModel], type]]):
                                                      Optional model to
                                                      deserialize the response
                                                      body into.
        """
        self._is_async_response = False
        self.status = response.status_code
        self._config = self._extract_config(response)
        self.data = cast(T, self._parse_data(response, model_cls))
        self.pagination = self._extract_pagination(response)
        self.page_count = self.pagination.page_count
        self.action_id = self._parse_action_id(response)

    @classmethod
    async def from_async(
        cls,
        response: httpx.Response,
        model_cls: type[DevopnessBaseModel] | type | None = None,
    ) -> "DevopnessResponse[T]":
        """
        Asynchronously initialize an DevopnessResponse object from an httpx.Response.

        Args:
            response (httpx.Response): The HTTP response to wrap.
            model_cls (Optional[Union[type[DevopnessBaseModel], type]]):
                                                      Optional model to
                                                      deserialize the response
                                                      body into.
        """
        result = cls.__new__(cls)

        result._is_async_response = True
        result.status = response.status_code
        result._config = result._extract_config(response)
        result.data = cast(T, await result._async_parse_data(response, model_cls))
        result.pagination = result._extract_pagination(response)
        result.page_count = result.pagination.page_count
        result.action_id = result._parse_action_id(response)

        return result

    @staticmethod
    def _extract_link_pages(response: httpx.Response) -> dict[str, int]:
        """
        Parse the pagination Link header into a mapping of relation to page.

        Args:
            response (httpx.Response): The HTTP response object.

        Returns:
            dict[str, int]: Page numbers keyed by link relation
                            (e.g. ``first``, ``last``, ``next``, ``prev``).
        """
        links: dict[str, int] = {}
        link_header = response.headers.get("link", "")

        for link in link_header.split(","):
            parts = [p.strip() for p in link.split(";")]
            if len(parts) < 2:
                continue

            url_part, rel_part = parts[0], parts[1]
            rel = rel_part.removeprefix('rel="').removesuffix('"')
            try:
                url = urlparse(url_part.strip("<>"))
                page_values = parse_qs(url.query).get("page")
                if page_values:
                    links[rel] = int(page_values[0])
            except ValueError:
                continue

        return links

    @staticmethod
    def _extract_per_page(response: httpx.Response) -> int | None:
        """
        Extract the ``per_page`` query parameter from the originating request.

        Args:
            response (httpx.Response): The HTTP response object.

        Returns:
            Optional[int]: The requested page size, or None if unavailable.
        """
        try:
            request = response.request
        except RuntimeError:
            # httpx has no request attached to responses built outside the client.
            return None

        per_page_values = parse_qs(urlparse(str(request.url)).query).get("per_page")
        if not per_page_values:
            return None

        try:
            return int(per_page_values[0])
        except ValueError:
            return None

    def _extract_pagination(self, response: httpx.Response) -> Pagination:
        """
        Build pagination metadata from the Link header and the request.

        Args:
            response (httpx.Response): The HTTP response object.

        Returns:
            Pagination: Metadata describing the current page and its
                        neighbours.
        """
        links = self._extract_link_pages(response)
        page_count = links.get("last", 1)
        next_page = links.get("next")
        prev_page = links.get("prev")

        # Link relations are the source of truth here: next/prev bracket the
        # current page, and a response without either is the last (or only) page.
        if next_page is not None:
            current_page = next_page - 1
        elif prev_page is not None:
            current_page = prev_page + 1
        else:
            current_page = page_count

        return Pagination(
            current_page=current_page,
            per_page=self._extract_per_page(response),
            page_count=page_count,
            has_more_items=next_page is not None,
        )

    def _parse_action_id(self, response: httpx.Response) -> int | None:
        """
        Parse the 'x-devopness-action-id' header into an integer.

        Args:
            response (httpx.Response): The HTTP response object.

        Returns:
            Optional[int]: The parsed action ID, or None if invalid.
        """
        action_id_header = response.headers.get("x-devopness-action-id")

        try:
            return int(action_id_header) if action_id_header else None
        except ValueError:
            return None

    def _parse_data(
        self,
        response: httpx.Response,
        model_cls: type[DevopnessBaseModel] | type | None,
    ) -> (
        str
        | int
        | float
        | DevopnessBaseModel
        | list[DevopnessBaseModel]
        | dict[str, Any]
        | None
    ):
        """
        Parse the response data into the specified model class.

        Parameters:
            response: The HTTP response to parse
            model_cls: The target model class to convert the data into

        Returns:
            Parsed data in the requested format or opaque data in non-strict mode
        """
        raw_data: bytes = response.read()

        return self._deserialize_data(raw_data, model_cls)

    async def _async_parse_data(
        self,
        response: httpx.Response,
        model_cls: type[DevopnessBaseModel] | type | None,
    ) -> (
        str
        | int
        | float
        | DevopnessBaseModel
        | list[DevopnessBaseModel]
        | dict[str, Any]
        | None
    ):
        """
        Parse the response data into the specified model class.

        Parameters:
            response: The HTTP response to parse
            model_cls: The target model class to convert the data into

        Returns:
            Parsed data in the requested format or opaque data in non-strict mode
        """
        raw_data: bytes = await response.aread()

        return self._deserialize_data(raw_data, model_cls)

    def _deserialize_data(
        self,
        raw_data: bytes,
        model_cls: type[DevopnessBaseModel] | type | None,
    ) -> (
        str
        | int
        | float
        | DevopnessBaseModel
        | list[DevopnessBaseModel]
        | dict[str, Any]
        | None
    ):
        """
        Deserialize raw response data into the specified model class.
        """
        # Early return conditions
        if raw_data == b"" or model_cls is None:
            return None

        try:  # ruff:ignore[too-many-statements-in-try-clause]
            # Handle primitive types
            if model_cls is str:
                return raw_data.decode("utf-8")

            if model_cls is int:
                return int(raw_data.decode("utf-8"))

            if model_cls is float:
                return float(raw_data.decode("utf-8"))

            # Handle collection types
            model_origin = get_origin(model_cls)

            # Handle list type
            if model_origin is list:
                model_args: tuple[type[DevopnessBaseModel], ...] = get_args(model_cls)
                if len(model_args) != 1:
                    raise NotImplementedError(
                        "Only lists with a single type argument are supported"
                    )

                list_data = json.loads(raw_data.decode("utf-8"))
                if not isinstance(list_data, list):
                    # Route into the existing ValueError handler below, which
                    # warns with the model name and returns the raw body, so
                    # non-array bodies never escape as a bare TypeError.
                    raise ValueError(
                        f"Expected a JSON array of "
                        f"{self._model_name(model_args[0])} items, "
                        f"got {type(list_data).__name__}"
                    )
                return [model_args[0].from_dict(item) for item in list_data]

            # Handle DevopnessBaseModel
            if issubclass(model_cls, DevopnessBaseModel):
                dict_data: dict[str, Any] = json.loads(raw_data.decode("utf-8"))
                return model_cls.from_dict(dict_data)

        except ValidationError as e:
            if self._is_strict_validation_mode():
                raise

            if self._is_debug_mode():
                model_name = self._model_name(model_cls)
                msg = (
                    f"Failed to deserialize response body into {model_name}. "
                    "Returning opaque response data instead.\n\n"
                    f"Error: {self._safe_validation_error_details(e)}"
                )
                warn(msg, stacklevel=3)

            return self._opaque_data_from_raw_data(raw_data)

        except json.JSONDecodeError as e:
            model_name = self._model_name(model_cls)
            msg = (
                f"Failed to deserialize response body into {model_name}. "
                "Returning raw response data instead.\n\n"
                f"Error: {e}"
            )
            warn(msg, stacklevel=3)

        except ValueError as e:
            # Catches malformed primitive conversions (int()/float()) and
            # undecodable response bodies. Must stay after the
            # json.JSONDecodeError handler, which subclasses ValueError.
            model_name = self._model_name(model_cls)
            msg = (
                f"Failed to deserialize response body into {model_name}. "
                "Returning raw response data instead.\n\n"
                f"Error: {e}"
            )
            warn(msg, stacklevel=3)

        # Fallback to raw string data
        return raw_data.decode("utf-8", errors="replace")

    @staticmethod
    def _model_name(model_cls: type[DevopnessBaseModel] | type | None) -> str:
        return getattr(model_cls, "__name__", repr(model_cls)) if model_cls else "None"

    def _extract_config(self, response: httpx.Response) -> object | None:
        """
        Extract the client config attached to the originating request.
        """
        config: object | None = None
        request: httpx.Request | None

        try:
            request = response.request
        except RuntimeError:
            request = None

        if request is not None:
            extensions = getattr(request, "extensions", None)
            if isinstance(extensions, dict):
                state = extensions.get(DEVOPNESS_CLIENT_STATE_EXTENSION_KEY)
                config = getattr(state, "config", None)

        return config

    def _is_strict_validation_mode(self) -> bool:
        """
        Check whether response validation should raise on model mismatch.
        """
        strict_validation_mode = getattr(self._config, "strict_validation_mode", True)
        return strict_validation_mode

    def _is_debug_mode(self) -> bool:
        """
        Check whether debug warnings should be emitted during parsing.
        """
        debug_mode = getattr(self._config, "debug", False)
        return debug_mode

    @staticmethod
    def _safe_validation_error_details(error: ValidationError) -> str:
        error_details: list[str] = []
        for item in error.errors(include_url=False, include_input=False):
            loc = item.get("loc", ())
            loc_text = ".".join(str(part) for part in loc) if loc else "<root>"
            error_type = item.get("type", "unknown")
            error_details.append(f"{loc_text} ({error_type})")

        return "; ".join(error_details)

    def _opaque_data_from_raw_data(
        self, raw_data: bytes
    ) -> str | int | float | bool | dict[str, Any] | list[Any] | None:
        try:
            return self._wrap_opaque_data(json.loads(raw_data.decode("utf-8")))
        except json.JSONDecodeError:
            return raw_data.decode("utf-8")

    def _wrap_opaque_data(
        self, data: object
    ) -> str | int | float | bool | dict[str, Any] | list[Any] | None:
        if isinstance(data, dict):
            return _OpaqueResponseData(
                {key: self._wrap_opaque_data(value) for key, value in data.items()}
            )

        if isinstance(data, list):
            return [self._wrap_opaque_data(item) for item in data]

        return cast(str | int | float | bool | None, data)

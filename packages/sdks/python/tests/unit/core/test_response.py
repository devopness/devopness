import json
import math
import unittest
import warnings
from typing import Any, Self, cast
from unittest.mock import AsyncMock, Mock, patch

import httpx
from pydantic import ValidationError

from devopness import DevopnessClientConfig
from devopness.base import (
    DevopnessBaseModel,
    DevopnessClientState,
)
from devopness.client_state import DEVOPNESS_CLIENT_STATE_EXTENSION_KEY
from devopness.core import DevopnessResponse, Pagination


class DummyModel(DevopnessBaseModel):
    id: int

    @classmethod
    def from_json(cls, data: str) -> Self:
        json_data = json.loads(data)

        return cls(**json_data)


def build_response(
    content: Any = b"",
    status_code: int = 200,
    headers: dict[str, Any] | None = None,
    state: DevopnessClientState | None = None,
    url: str = "https://api.example.com/resource",
) -> Mock:
    response = Mock(spec=httpx.Response)
    request = httpx.Request("GET", url)

    if type(content) in (dict, list):
        response.read.return_value = json.dumps(content).encode("utf-8")
    else:
        response.read.return_value = content
    response.status_code = status_code
    response.headers = headers or {}
    request.extensions[DEVOPNESS_CLIENT_STATE_EXTENSION_KEY] = state
    response.request = request

    return response


def build_async_response(
    content: Any = b"",
    status_code: int = 200,
    headers: dict[str, Any] | None = None,
    state: DevopnessClientState | None = None,
) -> Mock:
    response = Mock(spec=httpx.Response)
    response.aread = AsyncMock()
    request = httpx.Request("GET", "https://api.example.com/resource")

    if type(content) in (dict, list):
        response.aread.return_value = json.dumps(content).encode("utf-8")
    else:
        response.aread.return_value = content
    response.status_code = status_code
    response.headers = headers or {}
    request.extensions[DEVOPNESS_CLIENT_STATE_EXTENSION_KEY] = state
    response.request = request

    return response


class TestDevopnessResponse(unittest.TestCase):
    def setUp(self) -> None:
        self.strict_state = DevopnessClientState(
            config=DevopnessClientConfig(strict_validation_mode=True)
        )
        self.lenient_state = DevopnessClientState(
            config=DevopnessClientConfig(
                strict_validation_mode=False,
            )
        )

    def test_devopness_response_with_dict(self) -> None:
        response: DevopnessResponse[DummyModel] = DevopnessResponse(
            build_response({"id": 123}, state=self.strict_state),
            DummyModel,
        )

        assert isinstance(response.data, DummyModel)
        assert response.data.id == 123

    def test_devopness_response_with_list(self) -> None:
        response: DevopnessResponse[list[DummyModel]] = DevopnessResponse(
            build_response([{"id": 123}, {"id": 456}], state=self.strict_state),
            list[DummyModel],
        )

        assert isinstance(response.data, list)
        assert len(response.data) == 2
        assert response.data[0].id == 123
        assert response.data[1].id == 456

    def test_devopness_response_with_non_array_list_body(self) -> None:
        payloads = (
            (b"null", "NoneType"),
            (b"42", "int"),
            (b'{"error": "oops"}', "dict"),
            (b'"str"', "str"),
        )

        for state, mode in (
            (self.strict_state, "strict"),
            (self.lenient_state, "non-strict"),
        ):
            for body, json_type in payloads:
                with self.subTest(mode=mode, body=body):
                    with warnings.catch_warnings(record=True) as recorded_warnings:
                        warnings.simplefilter("always")
                        response: DevopnessResponse[list[DummyModel]] = (
                            DevopnessResponse(
                                build_response(body, state=state),
                                list[DummyModel],
                            )
                        )

                    data = cast(Any, response.data)

                    assert isinstance(data, str)
                    assert data == body.decode("utf-8")

                    assert len(recorded_warnings) == 1
                    warning_message = str(recorded_warnings[0].message)
                    assert (
                        "Failed to deserialize response body into list"
                        in warning_message
                    )
                    assert (
                        "Expected a JSON array of DummyModel items" in warning_message
                    )
                    assert f"got {json_type}" in warning_message
                    assert "Returning raw response data instead" in warning_message

    def test_devopness_response_with_valid_list_in_non_strict_mode(self) -> None:
        response: DevopnessResponse[list[DummyModel]] = DevopnessResponse(
            build_response([{"id": 789}], state=self.lenient_state),
            list[DummyModel],
        )

        assert isinstance(response.data, list)
        assert len(response.data) == 1
        assert response.data[0].id == 789

    def test_devopness_response_with_str(self) -> None:
        response: DevopnessResponse[str] = DevopnessResponse(
            build_response(b"Hello", state=self.strict_state),
            str,
        )

        assert isinstance(response.data, str)
        assert response.data == "Hello"

    def test_devopness_response_with_int(self) -> None:
        response: DevopnessResponse[int] = DevopnessResponse(
            build_response(b"42", state=self.strict_state),
            int,
        )

        assert isinstance(response.data, int)
        assert response.data == 42

    def test_devopness_response_with_float(self) -> None:
        expected_value = float("3.14")
        response: DevopnessResponse[float] = DevopnessResponse(
            build_response(
                str(expected_value).encode("utf-8"), state=self.strict_state
            ),
            float,
        )

        assert isinstance(response.data, float)
        assert math.isclose(response.data, expected_value)

    def test_devopness_response_with_invalid_int_body(self) -> None:
        with warnings.catch_warnings(record=True) as recorded_warnings:
            warnings.simplefilter("always")
            response: DevopnessResponse[int] = DevopnessResponse(
                build_response(b"not-a-number", state=self.strict_state),
                int,
            )

        data = cast(Any, response.data)

        assert isinstance(data, str)
        assert data == "not-a-number"

        warning_message = str(recorded_warnings[0].message)
        assert "Failed to deserialize response body into int" in warning_message
        assert "Returning raw response data instead" in warning_message

    def test_devopness_response_with_invalid_float_body(self) -> None:
        with warnings.catch_warnings(record=True) as recorded_warnings:
            warnings.simplefilter("always")
            response: DevopnessResponse[float] = DevopnessResponse(
                build_response(b"not-a-float", state=self.strict_state),
                float,
            )

        data = cast(Any, response.data)

        assert isinstance(data, str)
        assert data == "not-a-float"

        warning_message = str(recorded_warnings[0].message)
        assert "Failed to deserialize response body into float" in warning_message
        assert "Returning raw response data instead" in warning_message

    def test_devopness_response_with_invalid_utf8_body(self) -> None:
        with warnings.catch_warnings(record=True) as recorded_warnings:
            warnings.simplefilter("always")
            response: DevopnessResponse[str] = DevopnessResponse(
                build_response(b"\xff\xfe\xfd", state=self.strict_state),
                str,
            )

        data = cast(Any, response.data)

        assert isinstance(data, str)
        assert data == "\ufffd\ufffd\ufffd"

        warning_message = str(recorded_warnings[0].message)
        assert "Failed to deserialize response body into str" in warning_message
        assert "Returning raw response data instead" in warning_message

    def test_devopness_response_with_invalid_utf8_int_body(self) -> None:
        with warnings.catch_warnings(record=True) as recorded_warnings:
            warnings.simplefilter("always")
            response: DevopnessResponse[int] = DevopnessResponse(
                build_response(b"\xff\xfe\xfd", state=self.strict_state),
                int,
            )

        data = cast(Any, response.data)

        assert isinstance(data, str)
        assert data == "\ufffd\ufffd\ufffd"

        warning_message = str(recorded_warnings[0].message)
        assert "Failed to deserialize response body into int" in warning_message
        assert "Returning raw response data instead" in warning_message

    def test_devopness_response_with_empty_body(self) -> None:
        response: DevopnessResponse[None] = DevopnessResponse(
            build_response(b"", state=self.strict_state),
        )

        assert response.data is None

    def test_devopness_response_without_originating_request(self) -> None:
        response = httpx.Response(200, content=b'{"id":123}')

        parsed_response: DevopnessResponse[DummyModel] = DevopnessResponse(
            response,
            DummyModel,
        )

        assert isinstance(parsed_response.data, DummyModel)
        assert parsed_response.data.id == 123

    def test_devopness_response_with_action_id(self) -> None:
        response: DevopnessResponse[None] = DevopnessResponse(
            build_response(
                headers={"x-devopness-action-id": "456"},
                state=self.strict_state,
            ),
        )

        assert response.action_id == 456

    def test_devopness_response_with_invalid_action_id(self) -> None:
        response: DevopnessResponse[None] = DevopnessResponse(
            build_response(
                headers={"x-devopness-action-id": "invalid"},
                state=self.strict_state,
            ),
        )

        assert response.action_id is None

    def test_devopness_response_with_pagination_last_page(self) -> None:
        response: DevopnessResponse[None] = DevopnessResponse(
            build_response(
                headers={
                    "link": '<https://api.example.com?page=5>; rel="last", <https://api.example.com?page=1>; rel="first"'
                },
                state=self.strict_state,
            ),
        )

        assert response.page_count == 5

    def test_devopness_response_with_no_pagination(self) -> None:
        response: DevopnessResponse[None] = DevopnessResponse(
            build_response(state=self.strict_state),
        )

        assert response.page_count == 1

    def test_devopness_response_pagination_first_page(self) -> None:
        response: DevopnessResponse[None] = DevopnessResponse(
            build_response(
                url="https://api.example.com/resource?per_page=15",
                headers={
                    "link": (
                        '<https://api.example.com/resource?page=1>; rel="first", '
                        '<https://api.example.com/resource?page=2>; rel="next", '
                        '<https://api.example.com/resource?page=5>; rel="last"'
                    )
                },
                state=self.strict_state,
            ),
        )

        assert response.page_count == 5
        assert response.pagination == Pagination(
            current_page=1,
            per_page=15,
            page_count=5,
            has_more_items=True,
        )

    def test_devopness_response_pagination_middle_page(self) -> None:
        response: DevopnessResponse[None] = DevopnessResponse(
            build_response(
                headers={
                    "link": (
                        '<https://api.example.com/resource?page=1>; rel="first", '
                        '<https://api.example.com/resource?page=1>; rel="prev", '
                        '<https://api.example.com/resource?page=3>; rel="next", '
                        '<https://api.example.com/resource?page=5>; rel="last"'
                    )
                },
                state=self.strict_state,
            ),
        )

        assert response.pagination == Pagination(
            current_page=2,
            per_page=None,
            page_count=5,
            has_more_items=True,
        )

    def test_devopness_response_pagination_last_page(self) -> None:
        response: DevopnessResponse[None] = DevopnessResponse(
            build_response(
                headers={
                    "link": (
                        '<https://api.example.com/resource?page=1>; rel="first", '
                        '<https://api.example.com/resource?page=4>; rel="prev", '
                        '<https://api.example.com/resource?page=5>; rel="last"'
                    )
                },
                state=self.strict_state,
            ),
        )

        assert response.pagination == Pagination(
            current_page=5,
            per_page=None,
            page_count=5,
            has_more_items=False,
        )

    def test_devopness_response_pagination_single_page(self) -> None:
        response: DevopnessResponse[None] = DevopnessResponse(
            build_response(
                headers={
                    "link": (
                        '<https://api.example.com/resource?page=1>; rel="first", '
                        '<https://api.example.com/resource?page=1>; rel="last"'
                    )
                },
                state=self.strict_state,
            ),
        )

        assert response.pagination == Pagination(
            current_page=1,
            per_page=None,
            page_count=1,
            has_more_items=False,
        )

    def test_devopness_response_pagination_without_link_header(self) -> None:
        response: DevopnessResponse[None] = DevopnessResponse(
            build_response(state=self.strict_state),
        )

        assert response.pagination == Pagination(
            current_page=1,
            per_page=None,
            page_count=1,
            has_more_items=False,
        )

    def test_devopness_response_strict_validation_raises(self) -> None:
        with self.assertRaises(ValidationError):
            DevopnessResponse(
                build_response({"id": "not-an-int"}, state=self.strict_state),
                DummyModel,
            )

    def test_devopness_response_non_strict_validation_returns_opaque_data(
        self,
    ) -> None:
        with warnings.catch_warnings(record=True) as recorded_warnings:
            response: DevopnessResponse[DummyModel] = DevopnessResponse(
                build_response(
                    {
                        "id": "not-an-int",
                        "name": "Sample user",
                        "profile": {"slug": "sample-user"},
                    },
                    state=self.lenient_state,
                ),
                DummyModel,
            )

        data = cast(Any, response.data)

        assert data.id == "not-an-int"
        assert data.name == "Sample user"
        assert data["id"] == "not-an-int"
        assert data.profile.slug == "sample-user"
        assert len(recorded_warnings) == 0

    def test_devopness_response_non_strict_validation_warns_in_debug_mode(
        self,
    ) -> None:
        debug_state = DevopnessClientState(
            config=DevopnessClientConfig(
                strict_validation_mode=False,
                debug=True,
            )
        )

        with warnings.catch_warnings(record=True) as recorded_warnings:
            warnings.simplefilter("always")
            response: DevopnessResponse[DummyModel] = DevopnessResponse(
                build_response(
                    {
                        "id": "not-an-int",
                        "name": "Sample user",
                        "access_token": "secret-access-token",
                        "refresh_token": "secret-refresh-token",
                    },
                    state=debug_state,
                ),
                DummyModel,
            )

        data = cast(Any, response.data)

        assert data.name == "Sample user"
        assert len(recorded_warnings) == 1
        warning_message = str(recorded_warnings[0].message)
        assert "Failed to deserialize response body into DummyModel" in warning_message
        assert "Returning opaque response data instead" in warning_message
        assert "id (int_parsing)" in warning_message
        assert "not-an-int" not in warning_message
        assert "secret-access-token" not in warning_message
        assert "secret-refresh-token" not in warning_message


class TestDevopnessResponseAsync(unittest.IsolatedAsyncioTestCase):
    def setUp(self) -> None:
        self.strict_state = DevopnessClientState(
            config=DevopnessClientConfig(strict_validation_mode=True)
        )
        self.lenient_state = DevopnessClientState(
            config=DevopnessClientConfig(
                strict_validation_mode=False,
            )
        )

    @patch("httpx.AsyncClient.get")
    async def test_devopness_response_async(
        self,
        mock: Mock,
    ) -> None:
        url = "https://api.example.com/resource"
        mock.return_value = build_async_response({"id": 123})

        httpx_client = httpx.AsyncClient()
        httpx_response = await httpx_client.get(url)

        response: DevopnessResponse[DummyModel] = await DevopnessResponse.from_async(
            httpx_response, DummyModel
        )

        assert isinstance(response.data, DummyModel)
        assert response.data.id == 123

    async def test_devopness_response_async_non_strict_validation_returns_opaque_data(
        self,
    ) -> None:
        response: DevopnessResponse[DummyModel] = await DevopnessResponse.from_async(
            build_async_response(
                {"id": "not-an-int", "name": "Sample user"},
                state=self.lenient_state,
            ),
            DummyModel,
        )

        data = cast(Any, response.data)

        assert data.id == "not-an-int"
        assert data.name == "Sample user"
        assert data["name"] == "Sample user"

    async def test_devopness_response_async_with_non_array_list_body(self) -> None:
        payloads = (
            (b"null", "NoneType"),
            (b"42", "int"),
            (b'{"error": "oops"}', "dict"),
            (b'"str"', "str"),
        )

        for state, mode in (
            (self.strict_state, "strict"),
            (self.lenient_state, "non-strict"),
        ):
            for body, json_type in payloads:
                with self.subTest(mode=mode, body=body):
                    with warnings.catch_warnings(record=True) as recorded_warnings:
                        warnings.simplefilter("always")
                        response: DevopnessResponse[
                            list[DummyModel]
                        ] = await DevopnessResponse.from_async(
                            build_async_response(body, state=state),
                            list[DummyModel],
                        )

                    data = cast(Any, response.data)

                    assert isinstance(data, str)
                    assert data == body.decode("utf-8")

                    assert len(recorded_warnings) == 1
                    warning_message = str(recorded_warnings[0].message)
                    assert (
                        "Failed to deserialize response body into list"
                        in warning_message
                    )
                    assert (
                        "Expected a JSON array of DummyModel items" in warning_message
                    )
                    assert f"got {json_type}" in warning_message
                    assert "Returning raw response data instead" in warning_message

    async def test_devopness_response_async_with_invalid_int_body(self) -> None:
        with warnings.catch_warnings(record=True) as recorded_warnings:
            warnings.simplefilter("always")
            response: DevopnessResponse[int] = await DevopnessResponse.from_async(
                build_async_response(b"not-a-number", state=self.strict_state),
                int,
            )

        data = cast(Any, response.data)

        assert isinstance(data, str)
        assert data == "not-a-number"

        warning_message = str(recorded_warnings[0].message)
        assert "Failed to deserialize response body into int" in warning_message
        assert "Returning raw response data instead" in warning_message

    async def test_devopness_response_async_with_invalid_float_body(self) -> None:
        with warnings.catch_warnings(record=True) as recorded_warnings:
            warnings.simplefilter("always")
            response: DevopnessResponse[float] = await DevopnessResponse.from_async(
                build_async_response(b"not-a-float", state=self.strict_state),
                float,
            )

        data = cast(Any, response.data)

        assert isinstance(data, str)
        assert data == "not-a-float"

        warning_message = str(recorded_warnings[0].message)
        assert "Failed to deserialize response body into float" in warning_message
        assert "Returning raw response data instead" in warning_message

    async def test_devopness_response_async_with_invalid_utf8_body(self) -> None:
        with warnings.catch_warnings(record=True) as recorded_warnings:
            warnings.simplefilter("always")
            response: DevopnessResponse[str] = await DevopnessResponse.from_async(
                build_async_response(b"\xff\xfe\xfd", state=self.strict_state),
                str,
            )

        data = cast(Any, response.data)

        assert isinstance(data, str)
        assert data == "\ufffd\ufffd\ufffd"

        warning_message = str(recorded_warnings[0].message)
        assert "Failed to deserialize response body into str" in warning_message
        assert "Returning raw response data instead" in warning_message

    async def test_devopness_response_async_without_originating_request(
        self,
    ) -> None:
        response = httpx.Response(200, content=b'{"id":123}')

        parsed_response_value: DevopnessResponse[DummyModel]
        parsed_response_value = await DevopnessResponse.from_async(
            response,
            DummyModel,
        )

        assert isinstance(parsed_response_value.data, DummyModel)
        assert parsed_response_value.data.id == 123

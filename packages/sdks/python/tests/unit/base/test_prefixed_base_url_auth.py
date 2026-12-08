import sys
import unittest
from datetime import UTC, datetime, timedelta

import httpx

from devopness import DevopnessClientConfig
from devopness.base import (
    DevopnessBaseService,
    DevopnessBaseServiceAsync,
    DevopnessClientState,
)

TOKEN_RESPONSE = b'{"access_token": "abc", "refresh_token": "def", "expires_in": 3600}'


class RecordingTransport(httpx.BaseTransport):
    """Test transport that records every request reaching the transport layer."""

    def __init__(self) -> None:
        self.requests: list[httpx.Request] = []

    def handle_request(self, request: httpx.Request) -> httpx.Response:
        self.requests.append(request)
        return httpx.Response(200, content=TOKEN_RESPONSE)


class RecordingAsyncTransport(httpx.AsyncBaseTransport):
    """Test transport that records every request reaching the transport layer."""

    def __init__(self) -> None:
        self.requests: list[httpx.Request] = []

    async def handle_async_request(self, request: httpx.Request) -> httpx.Response:
        self.requests.append(request)
        return httpx.Response(200, content=TOKEN_RESPONSE)


class TestTokenChangeRequestWithPrefixedBaseUrl(unittest.TestCase):
    """
    Regression tests for token-change request detection when the configured
    base_url contains a path prefix (e.g. a proxied deployment behind
    https://example.com/api/v1).

    With a prefixed base_url, request and response URLs carry the prefix
    (e.g. /api/v1/users/refresh-token). Token-change detection must still
    recognize them:

    - The request hook must not refresh the token for the refresh-token
      request itself (re-entering the hook recursed until RecursionError).
    - The response hook must save tokens from login and refresh-token
      responses (previously silently discarded, corrupting auth state).
    """

    def setUp(self) -> None:
        self.transport = RecordingTransport()

    def make_service(
        self,
        base_url: str,
        token_expires_at: datetime | None = None,
    ) -> DevopnessBaseService:
        state = DevopnessClientState(
            config=DevopnessClientConfig(
                base_url=base_url,
                auto_refresh_token=True,
            )
        )
        state.access_token = "old"  # ruff:ignore[hardcoded-password-string]
        state.refresh_token = "old-refresh"  # ruff:ignore[hardcoded-password-string]
        state.token_expires_at = token_expires_at
        state.http_client = httpx.Client(
            base_url=state.config.base_url,
            transport=self.transport,
        )
        self.state = state
        return DevopnessBaseService(state)

    def test_unprefixed_base_url_refreshes_once_and_saves_token(self) -> None:
        """Control: without a prefix, refresh works and saves the new token."""
        service = self.make_service("https://test.local", token_expires_at=None)

        service._get("/servers")

        # One refresh-token request, then the original request once the
        # hook has refreshed the token.
        self.assertEqual(
            [request.url.path for request in self.transport.requests],
            ["/users/refresh-token", "/servers"],
        )
        self.assertEqual(self.state.access_token, "abc")

    def test_prefixed_base_url_refresh_does_not_recurse(self) -> None:
        """A prefixed base_url must not refresh the token into itself."""
        service = self.make_service("https://test.local/api/v1", token_expires_at=None)

        old_limit = sys.getrecursionlimit()
        sys.setrecursionlimit(120)
        try:
            service._get("/servers")
        finally:
            sys.setrecursionlimit(old_limit)

        # The refresh-token request must be recognized as a token change
        # (no re-entrant auth) and still reach the transport, followed by
        # the original request.
        self.assertEqual(
            [request.url.path for request in self.transport.requests],
            ["/api/v1/users/refresh-token", "/api/v1/servers"],
        )
        self.assertEqual(self.state.access_token, "abc")

    def test_prefixed_base_url_login_saves_token_from_response(self) -> None:
        """A prefixed base_url must not discard the token from a login response."""
        service = self.make_service(
            "https://test.local/api/v1",
            token_expires_at=datetime.now(UTC) + timedelta(hours=1),
        )

        response = service._post("/users/login", {"email": "e", "password": "p"})

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.url.path, "/api/v1/users/login")
        self.assertEqual(self.state.access_token, "abc")
        self.assertEqual(self.state.refresh_token, "def")
        self.assertIsNotNone(self.state.token_expires_at)


class TestTokenChangeRequestWithPrefixedBaseUrlAsync(unittest.IsolatedAsyncioTestCase):
    """Async counterparts of the prefixed base_url regression tests."""

    def setUp(self) -> None:
        self.transport = RecordingAsyncTransport()

    def make_service(
        self,
        base_url: str,
        token_expires_at: datetime | None = None,
    ) -> DevopnessBaseServiceAsync:
        state = DevopnessClientState(
            config=DevopnessClientConfig(
                base_url=base_url,
                auto_refresh_token=True,
            )
        )
        state.access_token = "old"  # ruff:ignore[hardcoded-password-string]
        state.refresh_token = "old-refresh"  # ruff:ignore[hardcoded-password-string]
        state.token_expires_at = token_expires_at
        state.http_client_async = httpx.AsyncClient(
            base_url=state.config.base_url,
            transport=self.transport,
        )
        self.state = state
        return DevopnessBaseServiceAsync(state)

    async def test_unprefixed_base_url_refreshes_once_and_saves_token(self) -> None:
        """Control: without a prefix, refresh works and saves the new token."""
        service = self.make_service("https://test.local", token_expires_at=None)

        await service._get("/servers")

        self.assertEqual(
            [request.url.path for request in self.transport.requests],
            ["/users/refresh-token", "/servers"],
        )
        self.assertEqual(self.state.access_token, "abc")

    async def test_prefixed_base_url_refresh_does_not_recurse(self) -> None:
        """A prefixed base_url must not refresh the token into itself."""
        service = self.make_service("https://test.local/api/v1", token_expires_at=None)

        old_limit = sys.getrecursionlimit()
        sys.setrecursionlimit(120)
        try:
            await service._get("/servers")
        finally:
            sys.setrecursionlimit(old_limit)

        self.assertEqual(
            [request.url.path for request in self.transport.requests],
            ["/api/v1/users/refresh-token", "/api/v1/servers"],
        )
        self.assertEqual(self.state.access_token, "abc")

    async def test_prefixed_base_url_login_saves_token_from_response(self) -> None:
        """A prefixed base_url must not discard the token from a login response."""
        service = self.make_service(
            "https://test.local/api/v1",
            token_expires_at=datetime.now(UTC) + timedelta(hours=1),
        )

        response = await service._post("/users/login", {"email": "e", "password": "p"})

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.url.path, "/api/v1/users/login")
        self.assertEqual(self.state.access_token, "abc")
        self.assertEqual(self.state.refresh_token, "def")
        self.assertIsNotNone(self.state.token_expires_at)


if __name__ == "__main__":
    unittest.main()

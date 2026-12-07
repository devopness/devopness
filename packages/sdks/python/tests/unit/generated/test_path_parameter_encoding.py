import unittest
from typing import Any
from unittest.mock import AsyncMock, Mock, patch

import httpx

from devopness import DevopnessClientConfig
from devopness.base import DevopnessClientState
from devopness.generated.api.credentials_repositories_api import (
    CredentialsRepositoriesApiService,
    CredentialsRepositoriesApiServiceAsync,
)

REPOSITORY_JSON: dict[str, Any] = {
    "name": "repo",
    "user_name": "owner",
    "full_name": "owner/repo",
    "html_url": "https://vcs.example/owner/repo",
    "branches": [],
    "tags": [],
}

# (repository_owner, repository_name, expected wire request-target)
ENCODING_CASES = [
    (
        "normal identifier",
        "octocat",
        "hello-world",
        "/credentials/123/repositories/octocat/hello-world",
    ),
    (
        "question mark",
        "octocat",
        "repo?param=1",
        "/credentials/123/repositories/octocat/repo%3Fparam%3D1",
    ),
    (
        "hash fragment",
        "octocat",
        "repo#secret",
        "/credentials/123/repositories/octocat/repo%23secret",
    ),
    ("slash", "octocat", "a/b", "/credentials/123/repositories/octocat/a%2Fb"),
    ("single dot", "octocat", ".", "/credentials/123/repositories/octocat/%2E"),
    ("double dot", "octocat", "..", "/credentials/123/repositories/octocat/%2E%2E"),
    (
        "parent traversal",
        "octocat",
        "../admin",
        "/credentials/123/repositories/octocat/%2E%2E%2Fadmin",
    ),
    (
        "grandparent traversal",
        "octocat",
        "../../admin",
        "/credentials/123/repositories/octocat/%2E%2E%2F%2E%2E%2Fadmin",
    ),
]

REPOSITORIES_SEGMENT = "/credentials/123/repositories/octocat/"


class TestPathParameterEncodingSync(unittest.TestCase):
    def setUp(self) -> None:
        self.state = DevopnessClientState(
            config=DevopnessClientConfig(
                base_url="https://test.local",
                auto_refresh_token=False,
            )
        )
        self.state.setup_http_client(False)
        self.addCleanup(self.state.close)
        self.service = CredentialsRepositoriesApiService(self.state)

    @patch("httpx.Client._send_single_request")
    def test_get_credential_repository_encodes_path_parameters(
        self,
        mock: Mock,
    ) -> None:
        mock.return_value = httpx.Response(
            200,
            json=REPOSITORY_JSON,
            request=httpx.Request("GET", "https://test.local"),
        )

        for label, owner, name, expected_wire_path in ENCODING_CASES:
            with self.subTest(case=label):
                mock.reset_mock()

                self.service.get_credential_repository(
                    123,
                    repository_name=name,
                    repository_owner=owner,
                )

                request: httpx.Request = mock.call_args[0][0]
                self.assertIsInstance(request, httpx.Request)
                self.assertEqual(request.method, "GET")

                # The wire request-target must keep every caller-controlled
                # character percent-encoded inside its own path segment: no
                # query injection (?), no fragment stripping (#), no segment
                # splitting (/) and no dot-segment normalization (. / ..).
                self.assertEqual(request.url.raw_path.decode(), expected_wire_path)
                self.assertEqual(request.url.fragment, "")
                if "?" in name:
                    self.assertEqual(request.url.query, b"")
                if ".." in name:
                    # the request must not escape the intended collection
                    self.assertTrue(
                        request.url.path.startswith(REPOSITORIES_SEGMENT),
                        "dot-segments were normalized: endpoint was retargeted",
                    )


class TestPathParameterEncodingAsync(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self) -> None:
        self.state = DevopnessClientState(
            config=DevopnessClientConfig(
                base_url="https://test.local",
                auto_refresh_token=False,
            )
        )
        self.state.setup_http_client(True)
        self.addAsyncCleanup(self.state.aclose)
        self.service = CredentialsRepositoriesApiServiceAsync(self.state)

    @patch("httpx.AsyncClient._send_single_request")
    async def test_get_credential_repository_encodes_path_parameters(
        self,
        mock: AsyncMock,
    ) -> None:
        mock.return_value = httpx.Response(
            200,
            json=REPOSITORY_JSON,
            request=httpx.Request("GET", "https://test.local"),
        )

        for label, owner, name, expected_wire_path in ENCODING_CASES:
            with self.subTest(case=label):
                mock.reset_mock()

                await self.service.get_credential_repository(
                    123,
                    repository_name=name,
                    repository_owner=owner,
                )

                request: httpx.Request = mock.call_args[0][0]
                self.assertIsInstance(request, httpx.Request)
                self.assertEqual(request.method, "GET")

                self.assertEqual(request.url.raw_path.decode(), expected_wire_path)
                self.assertEqual(request.url.fragment, "")
                if "?" in name:
                    self.assertEqual(request.url.query, b"")
                if ".." in name:
                    self.assertTrue(
                        request.url.path.startswith(REPOSITORIES_SEGMENT),
                        "dot-segments were normalized: endpoint was retargeted",
                    )

import unittest
from unittest.mock import Mock, patch

import httpx

from devopness import DevopnessClientConfig
from devopness.base import DevopnessClientState
from devopness.generated.api.variables_api import VariablesApiService


class TestVariablesApiService(unittest.TestCase):
    def setUp(self) -> None:
        self.state = DevopnessClientState(
            config=DevopnessClientConfig(
                base_url="https://test.local",
                auto_refresh_token=False,
            )
        )
        self.state.setup_http_client(False)
        self.addCleanup(self.state.close)
        self.service = VariablesApiService(self.state)

    @patch("httpx.Client._send_single_request")
    def test_list_variables_by_resource_type_preserves_explicit_false_query_parameter(
        self,
        mock: Mock,
    ) -> None:
        mock.return_value = httpx.Response(
            200,
            json=[],
            request=httpx.Request("GET", "https://test.local"),
        )

        self.service.list_variables_by_resource_type(
            123,
            "project",
            include_virtual_variables=False,
        )

        request: httpx.Request = mock.call_args[0][0]
        self.assertIsInstance(request, httpx.Request)

        self.assertEqual(request.method, "GET")
        self.assertIn("include_virtual_variables=false", str(request.url))

    @patch("httpx.Client._send_single_request")
    def test_list_variables_by_resource_type_preserves_explicit_true_query_parameter(
        self,
        mock: Mock,
    ) -> None:
        mock.return_value = httpx.Response(
            200,
            json=[],
            request=httpx.Request("GET", "https://test.local"),
        )

        self.service.list_variables_by_resource_type(
            123,
            "project",
            include_virtual_variables=True,
        )

        request: httpx.Request = mock.call_args[0][0]
        self.assertIsInstance(request, httpx.Request)

        self.assertEqual(request.method, "GET")
        self.assertIn("include_virtual_variables=true", str(request.url))

    @patch("httpx.Client._send_single_request")
    def test_list_variables_by_resource_type_omits_unset_query_parameters(
        self,
        mock: Mock,
    ) -> None:
        mock.return_value = httpx.Response(
            200,
            json=[],
            request=httpx.Request("GET", "https://test.local"),
        )

        self.service.list_variables_by_resource_type(123, "project")

        request: httpx.Request = mock.call_args[0][0]
        self.assertIsInstance(request, httpx.Request)

        self.assertEqual(request.method, "GET")
        self.assertNotIn("include_virtual_variables", str(request.url))

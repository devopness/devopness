import copy
import pickle
import unittest
from unittest.mock import Mock, patch

import httpx

from devopness.core import DevopnessApiError


class DevopnessApiErrorTests(unittest.TestCase):
    def test_devopness_api_error_formats_scalar_and_nested_error_values(self) -> None:
        assert DevopnessApiError._format_error_values("message") == ["message"]
        assert DevopnessApiError._format_error_values(None) == ["None"]
        assert DevopnessApiError._format_error_values({"code": 429}) == [
            '{"code": 429}'
        ]
        assert DevopnessApiError._format_error_values([]) == [""]
        assert DevopnessApiError._format_error_values(["one", ["two", []]]) == [
            "one",
            "two",
            "",
        ]

    @patch("httpx.Client.post")
    def test_devopness_api_error_with_validation_errors(
        self,
        mock: Mock,
    ) -> None:
        url = "https://api.devopness.com/projects"
        mock.return_value = httpx.Response(
            status_code=422,
            json={
                "message": "Validation failed",
                "errors": {
                    "name": ["This field is required."],
                    "description": ["Must be at least 10 characters."],
                },
            },
            request=httpx.Request("POST", url),
        )

        with httpx.Client() as client:
            response = client.post(url)

            with self.assertRaises(httpx.HTTPStatusError) as raises:
                response.raise_for_status()

            error = DevopnessApiError(raises.exception)

            assert error.request_url == url
            assert error.request_method == "POST"

            assert error.status_code == 422
            assert error.message == "Validation failed"

            assert error.errors is not None
            assert "name" in error.errors
            assert "description" in error.errors

            string_output = str(error)
            assert (
                "\nDevopness SDK Error: API Request Failed\n\n"
                "Request: POST https://api.devopness.com/projects\n"
                "Status Code: 422\n"
                "Message: Validation failed\n"
                "Errors:\n"
                "  - name:\n"
                "      This field is required.\n"
                "  - description:\n"
                "      Must be at least 10 characters."
            ) in string_output

    @patch("httpx.Client.put")
    def test_devopness_api_error_with_scalar_error_values(
        self,
        mock: Mock,
    ) -> None:
        url = "https://api.devopness.com/network-rules/12724"
        mock.return_value = httpx.Response(
            status_code=429,
            json={
                "message": "Too Many Requests",
                "errors": {
                    "retry_after_seconds": 30,
                },
            },
            request=httpx.Request("PUT", url),
        )

        with httpx.Client() as client:
            response = client.put(url)

            with self.assertRaises(httpx.HTTPStatusError) as raises:
                response.raise_for_status()

            error = DevopnessApiError(raises.exception)

            assert error.status_code == 429
            assert error.message == "Too Many Requests"
            assert error.errors is not None
            assert error.errors["retry_after_seconds"] == 30

            string_output = str(error)
            assert "retry_after_seconds" in string_output
            assert "30" in string_output

    @patch("httpx.Client.put")
    def test_devopness_api_error_string_output_handles_nested_error_values(
        self,
        mock: Mock,
    ) -> None:
        url = "https://api.devopness.com/network-rules/12724"
        mock.return_value = httpx.Response(
            status_code=422,
            json={
                "message": "Validation failed",
                "errors": {
                    "string_error": "message stays whole",
                    "none_error": None,
                    "dict_error": {"code": 429},
                    "nested_error": ["one", ["two", []]],
                },
            },
            request=httpx.Request("PUT", url),
        )

        with httpx.Client() as client:
            response = client.put(url)

            with self.assertRaises(httpx.HTTPStatusError) as raises:
                response.raise_for_status()

            error = DevopnessApiError(raises.exception)

            assert str(error) == (
                "\nDevopness SDK Error: API Request Failed\n\n"
                "Request: PUT https://api.devopness.com/network-rules/12724\n"
                "Status Code: 422\n"
                "Message: Validation failed\n"
                "Errors:\n"
                "  - string_error:\n"
                "      message stays whole\n"
                "  - none_error:\n"
                "      None\n"
                "  - dict_error:\n"
                '      {"code": 429}\n'
                "  - nested_error:\n"
                "      one\n"
                "      two\n"
                "      "
            )

    @patch("httpx.Client.get")
    def test_devopness_api_error_with_simple_error_message(
        self,
        mock: Mock,
    ) -> None:
        url = "https://api.devopness.com/users"
        mock.return_value = httpx.Response(
            status_code=404,
            json={"message": "Not Found"},
            request=httpx.Request("GET", url),
        )

        with httpx.Client() as client:
            response = client.get(url)

            with self.assertRaises(httpx.HTTPStatusError) as raises:
                response.raise_for_status()

            error = DevopnessApiError(raises.exception)

            assert error.status_code == 404
            assert error.message == "Not Found"

            assert error.errors is None

            assert error.request_url == url
            assert error.request_method == "GET"

            string_output = str(error)
            assert (
                "\nDevopness SDK Error: API Request Failed\n\n"
                "Request: GET https://api.devopness.com/users\n"
                "Status Code: 404\n"
                "Message: Not Found"
            ) in string_output

    @patch("httpx.Client.delete")
    def test_devopness_api_error_with_non_json_response(
        self,
        mock: Mock,
    ) -> None:
        url = "https://api.devopness.com/forbidden"
        mock.return_value = httpx.Response(
            status_code=403,
            content=b"Access denied",
            headers={"Content-Type": "text/plain"},
            request=httpx.Request("DELETE", url),
        )

        with httpx.Client() as client:
            response = client.delete(url)

            with self.assertRaises(httpx.HTTPStatusError) as raises:
                response.raise_for_status()

            error = DevopnessApiError(raises.exception)

            assert error.status_code == 403
            assert "403 Forbidden" in error.message

            assert error.errors is None

            assert error.response_text == "Access denied"
            assert "Access denied" not in error.message

            string_output = str(error)
            assert (
                "\nDevopness SDK Error: API Request Failed\n\n"
                "Request: DELETE https://api.devopness.com/forbidden\n"
                "Status Code: 403\n"
                "Message: Client error '403 Forbidden'"
            ) in string_output

    @patch("httpx.Client.put")
    def test_devopness_api_error_with_empty_json(
        self,
        mock: Mock,
    ) -> None:
        url = "https://api.devopness.com/bad"
        mock.return_value = httpx.Response(
            status_code=400,
            json={"foo": "bar"},
            request=httpx.Request("PUT", url),
        )

        with httpx.Client() as client:
            response = client.put(url)

            with self.assertRaises(httpx.HTTPStatusError) as raises:
                response.raise_for_status()

            error = DevopnessApiError(raises.exception)

            assert error.status_code == 400
            assert "400 Bad Request" in error.message

            assert error.errors is None

            string_output = str(error)
            assert (
                "\nDevopness SDK Error: API Request Failed\n\n"
                "Request: PUT https://api.devopness.com/bad\n"
                "Status Code: 400\n"
                "Message: Client error '400 Bad Request'"
            ) in string_output

    @patch("httpx.Client.get")
    def test_devopness_api_error_with_blank_message_falls_back_to_httpx(
        self,
        mock: Mock,
    ) -> None:
        url = "https://api.devopness.com/empty"
        mock.return_value = httpx.Response(
            status_code=500,
            json={"message": " "},
            request=httpx.Request("GET", url),
        )

        with httpx.Client() as client:
            response = client.get(url)

            with self.assertRaises(httpx.HTTPStatusError) as raises:
                response.raise_for_status()

            error = DevopnessApiError(raises.exception)

            assert error.status_code == 500
            assert "500 Internal Server Error" in error.message

            assert error.errors is None

            string_output = str(error)
            assert (
                "\nDevopness SDK Error: API Request Failed\n\n"
                "Request: GET https://api.devopness.com/empty\n"
                "Status Code: 500\n"
                "Message: Server error '500 Internal Server Error'"
            ) in string_output


class TestDevopnessApiErrorSerialization(unittest.TestCase):
    def build_error(self) -> DevopnessApiError:
        request = httpx.Request("POST", "https://api.devopness.com/projects")
        response = httpx.Response(
            status_code=422,
            json={
                "message": "Validation failed",
                "errors": {"name": ["This field is required."]},
            },
            request=request,
        )
        with self.assertRaises(httpx.HTTPStatusError) as context:
            response.raise_for_status()

        return DevopnessApiError(context.exception)

    def assert_error_fields(
        self,
        actual: DevopnessApiError,
        expected: DevopnessApiError,
    ) -> None:
        self.assertIsInstance(actual, DevopnessApiError)
        self.assertEqual(actual.status_code, expected.status_code)
        self.assertEqual(actual.response_text, expected.response_text)
        self.assertEqual(actual.request_url, expected.request_url)
        self.assertEqual(actual.request_method, expected.request_method)
        self.assertEqual(actual.message, expected.message)
        self.assertEqual(actual.errors, expected.errors)
        self.assertEqual(str(actual), str(expected))

    def test_pickle_round_trip(self) -> None:
        error = self.build_error()

        for protocol in range(pickle.HIGHEST_PROTOCOL + 1):
            with self.subTest(protocol=protocol):
                restored = pickle.loads(pickle.dumps(error, protocol=protocol))

                self.assertIsNot(restored, error)
                self.assert_error_fields(restored, error)

    def test_copy(self) -> None:
        error = self.build_error()

        copied = copy.copy(error)

        self.assertIsNot(copied, error)
        self.assert_error_fields(copied, error)

    def test_deepcopy(self) -> None:
        error = self.build_error()

        copied = copy.deepcopy(error)

        self.assertIsNot(copied, error)
        self.assert_error_fields(copied, error)

import copy
import pickle
import unittest

import httpx

from devopness.core.network_error import (
    DevopnessNetworkError,
    handle_network_errors,
    handle_network_errors_sync,
)


@handle_network_errors
async def failing_request() -> httpx.Response:
    # This will raise a real network error (DNS resolution failure)
    async with httpx.AsyncClient() as client:
        return await client.get("https://host.invalid/")


@handle_network_errors_sync
def failing_request_sync() -> httpx.Response:
    # This will raise a real network error (DNS resolution failure)
    with httpx.Client() as client:
        return client.get("https://host.invalid/")


class TestDevopnessNetworkError(unittest.IsolatedAsyncioTestCase):
    async def test_devopness_network_error(self) -> None:
        with self.assertRaises(DevopnessNetworkError) as context:
            await failing_request()

        error = context.exception

        assert error.url == "https://host.invalid/"
        assert error.method == "GET"

        assert isinstance(error.exception, httpx.RequestError)

        string_output = str(error)
        assert (
            "\nDevopness SDK Error: Network Request Failed\n\n"
            "Request: GET https://host.invalid/\n"
            "Exception: [Errno"
        ) in string_output

    def test_devopness_network_error_sync(self) -> None:
        with self.assertRaises(DevopnessNetworkError) as context:
            failing_request_sync()

        error = context.exception

        assert error.url == "https://host.invalid/"
        assert error.method == "GET"

        assert isinstance(error.exception, httpx.RequestError)

        string_output = str(error)
        assert (
            "\nDevopness SDK Error: Network Request Failed\n\n"
            "Request: GET https://host.invalid/\n"
            "Exception: [Errno"
        ) in string_output


class TestDevopnessNetworkErrorSerialization(unittest.TestCase):
    def build_error(self) -> DevopnessNetworkError:
        request = httpx.Request("GET", "https://host.invalid/")
        underlying_error = httpx.ConnectError("connection failed")
        underlying_error.request = request

        return DevopnessNetworkError(
            request.url,
            request.method,
            underlying_error,
        )

    def assert_error_fields(
        self,
        actual: DevopnessNetworkError,
        expected: DevopnessNetworkError,
    ) -> None:
        self.assertIsInstance(actual, DevopnessNetworkError)
        self.assertEqual(actual.url, expected.url)
        self.assertEqual(actual.method, expected.method)
        self.assertEqual(type(actual.exception), type(expected.exception))
        self.assertEqual(str(actual.exception), str(expected.exception))

        actual_request = actual.exception.request
        expected_request = expected.exception.request
        assert actual_request is not None
        assert expected_request is not None
        self.assertEqual(str(actual_request.url), str(expected_request.url))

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
        self.assertIs(copied.exception, error.exception)
        self.assert_error_fields(copied, error)

    def test_deepcopy(self) -> None:
        error = self.build_error()

        copied = copy.deepcopy(error)

        self.assertIsNot(copied, error)
        self.assertIsNot(copied.exception, error.exception)
        self.assert_error_fields(copied, error)

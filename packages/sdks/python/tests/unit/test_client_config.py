"""
Tests for the DevopnessClientConfig class
"""

import subprocess  # ruff:ignore[suspicious-subprocess-import]
import sys
import textwrap
import unittest
from importlib.metadata import PackageNotFoundError, version
from unittest import mock

from devopness import DevopnessClientConfig
from devopness.client_config import get_user_agent
from devopness.core.sdk_error import DevopnessSdkError


class TestDevopnessClientConfig(unittest.TestCase):
    def test_strict_validation_mode_defaults_to_true(self) -> None:
        config = DevopnessClientConfig()

        self.assertTrue(config.strict_validation_mode)

        config_from_dict = DevopnessClientConfig.from_dict({})

        self.assertTrue(config_from_dict.strict_validation_mode)

    def test_strict_validation_mode_can_be_disabled(self) -> None:
        config = DevopnessClientConfig(strict_validation_mode=False)

        self.assertFalse(config.strict_validation_mode)

        config_from_dict = DevopnessClientConfig.from_dict(
            {"strict_validation_mode": False}
        )

        self.assertFalse(config_from_dict.strict_validation_mode)

    def test_base_url_with_valid_values(self) -> None:
        config = DevopnessClientConfig(base_url="https://api.devopness.com")
        self.assertEqual(config.base_url, "https://api.devopness.com")

        config = DevopnessClientConfig.from_dict(
            {"base_url": "http://api.devopness.com"}
        )
        self.assertEqual(config.base_url, "http://api.devopness.com")

    def test_base_url_with_invalid_values(self) -> None:
        with self.assertRaises(DevopnessSdkError) as first_raises:
            DevopnessClientConfig.from_dict({"base_url": "invalid_url"})

        self.assertEqual(
            str(first_raises.exception),
            "\nDevopness SDK Error: Invalid 'base_url' in client configuration."
            "\nExpected a URL starting with 'http://' or 'https://', but received: 'invalid_url'."
            "\n"
            "\nHint: Make sure the 'base_url' includes the correct protocol, e.g., 'https://api.devopness.com'.",
        )

        with self.assertRaises(DevopnessSdkError) as second_raises:
            DevopnessClientConfig(base_url="api.devopness.com")

        self.assertEqual(
            str(second_raises.exception),
            "\nDevopness SDK Error: Invalid 'base_url' in client configuration."
            "\nExpected a URL starting with 'http://' or 'https://', but received: 'api.devopness.com'."
            "\n"
            "\nHint: Make sure the 'base_url' includes the correct protocol, e.g., 'https://api.devopness.com'.",
        )

        with self.assertRaises(DevopnessSdkError) as third_raises:
            DevopnessClientConfig(base_url="ftp://api.devopness.com/")

        self.assertEqual(
            str(third_raises.exception),
            "\nDevopness SDK Error: Invalid 'base_url' in client configuration."
            "\nExpected a URL starting with 'http://' or 'https://', but received: 'ftp://api.devopness.com/'."
            "\n"
            "\nHint: Make sure the 'base_url' includes the correct protocol, e.g., 'https://api.devopness.com'.",
        )

    def test_get_user_agent_uses_installed_package_version(self) -> None:
        user_agent = get_user_agent()

        installed_version = version("devopness")
        self.assertIn(
            f"devopness-sdk-python/{installed_version}",
            user_agent,
        )

    def test_get_user_agent_falls_back_without_package_metadata(self) -> None:
        with mock.patch(
            "devopness.client_config.version",
            side_effect=PackageNotFoundError("devopness"),
        ):
            user_agent = get_user_agent()

        self.assertIn("devopness-sdk-python/unknown", user_agent)

    def test_sdk_imports_and_constructs_without_package_metadata(self) -> None:
        """
        Simulates a source checkout where the 'devopness' distribution
        metadata is unavailable: the SDK must still import and construct
        its client configuration instead of raising at import time.
        """

        script = textwrap.dedent(
            """
            from unittest import mock
            from importlib.metadata import PackageNotFoundError

            with mock.patch(
                "importlib.metadata.version",
                side_effect=PackageNotFoundError("devopness"),
            ):
                import devopness

                config = devopness.DevopnessClientConfig()
                assert "devopness-sdk-python/unknown" in config.headers["User-Agent"]
            """
        )

        result = subprocess.run(  # ruff:ignore[subprocess-without-shell-equals-true]
            [sys.executable, "-c", script],
            capture_output=True,
            text=True,
            check=False,
        )

        self.assertEqual(
            result.returncode,
            0,
            f"SDK failed to import without package metadata:\n{result.stderr}",
        )

    def test_use_of_api_token_should_disable_auto_refresh_token(self) -> None:
        with self.assertWarns(UserWarning) as cm:
            config = DevopnessClientConfig(
                api_token="devopness_api_token",  # ruff:ignore[hardcoded-password-func-arg]
                auto_refresh_token=True,
            )

        self.assertFalse(config.auto_refresh_token)
        self.assertIn(
            "Incompatible configuration detected: 'api_token' and 'auto_refresh_token' cannot be used together. "
            "The 'auto_refresh_token' option has been disabled automatically. "
            "To avoid this warning, explicitly set 'auto_refresh_token=False' in your configuration.",
            str(cm.warning),
        )

import json
import unittest

from pydantic import Field, StrictStr

from devopness.base import DevopnessBaseModel
from devopness.models import (
    ApiErrorErrorsFieldNameInner,
    HookTypeParam,
    ProviderCallbackConfig,
)


class TestHookTypeParamEnum(unittest.TestCase):
    def test_enum_values(self) -> None:
        self.assertEqual(HookTypeParam.INCOMING.value, "incoming")
        self.assertEqual(HookTypeParam.OUTGOING.value, "outgoing")

    def test_enum_str_cast(self) -> None:
        self.assertEqual(str(HookTypeParam.INCOMING), "incoming")
        self.assertEqual(str(HookTypeParam.OUTGOING), "outgoing")

    def test_enum_f_string(self) -> None:
        self.assertEqual(f"{HookTypeParam.INCOMING}", "incoming")
        self.assertEqual(f"{HookTypeParam.OUTGOING}", "outgoing")

    def test_enum_identity(self) -> None:
        self.assertIs(HookTypeParam("incoming"), HookTypeParam.INCOMING)
        self.assertIs(HookTypeParam("outgoing"), HookTypeParam.OUTGOING)

    def test_enum_from_json(self) -> None:
        self.assertEqual(
            HookTypeParam.from_json(json.dumps("incoming")),
            HookTypeParam.INCOMING,
        )

        self.assertEqual(
            HookTypeParam.from_json(json.dumps("outgoing")),
            HookTypeParam.OUTGOING,
        )

    def test_enum_invalid_value_raises(self) -> None:
        with self.assertRaises(ValueError):
            HookTypeParam("invalid")

        with self.assertRaises(ValueError):
            HookTypeParam.from_json(json.dumps("not-a-hook-type"))

    def test_enum_is_instance(self) -> None:
        self.assertIsInstance(HookTypeParam.INCOMING, HookTypeParam)
        self.assertIsInstance(HookTypeParam.OUTGOING, HookTypeParam)

    def test_enum_list_members(self) -> None:
        expected = ["incoming", "outgoing"]
        actual = [e.value for e in HookTypeParam]
        self.assertListEqual(actual, expected)


class UnaliasedSampleModel(DevopnessBaseModel):
    name: StrictStr = Field(description="Name without an alias.")


class TestModelSerializationUsesApiAliases(unittest.TestCase):
    def test_provider_callback_config_to_dict_uses_alias(self) -> None:
        model = ProviderCallbackConfig.model_validate(
            {
                "field": "callback_code",
                "query_string": "code",
                "required": True,
                "type": "string",
            }
        )

        self.assertEqual(
            model.to_dict(),
            {
                "field": "callback_code",
                "query_string": "code",
                "required": True,
                "type": "string",
            },
        )
        self.assertNotIn("var_field", model.to_dict())

    def test_provider_callback_config_to_json_uses_alias(self) -> None:
        model = ProviderCallbackConfig.model_validate(
            {
                "field": "callback_code",
                "query_string": "code",
                "required": True,
                "type": "string",
            }
        )

        data = json.loads(model.to_json())

        self.assertEqual(data["field"], "callback_code")
        self.assertNotIn("var_field", data)

    def test_api_error_errors_field_name_inner_to_dict_uses_alias(self) -> None:
        model = ApiErrorErrorsFieldNameInner.model_validate(
            {"field": "installation_id"}
        )

        self.assertEqual(model.to_dict(), {"field": "installation_id"})

    def test_api_error_errors_field_name_inner_to_json_uses_alias(self) -> None:
        model = ApiErrorErrorsFieldNameInner.model_validate(
            {"field": "installation_id"}
        )

        self.assertEqual(json.loads(model.to_json()), {"field": "installation_id"})

    def test_models_without_aliases_keep_python_field_names(self) -> None:
        model = UnaliasedSampleModel.model_validate({"name": "dummy"})

        self.assertEqual(model.to_dict(), {"name": "dummy"})
        self.assertEqual(json.loads(model.to_json()), {"name": "dummy"})

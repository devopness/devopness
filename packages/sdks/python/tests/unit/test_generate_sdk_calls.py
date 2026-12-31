"""Validate the generated SDK_CALLS.txt contract."""

import re
from pathlib import Path

INDEX_PATH = Path(__file__).resolve().parents[2] / "SDK_CALLS.txt"


def read_index() -> tuple[list[str], list[str]]:
    """Return all header and entry lines from the generated index."""
    lines = INDEX_PATH.read_text(encoding="utf-8").strip().split("\n")
    header = [line for line in lines if line.startswith("#")]
    entries = [line for line in lines if not line.startswith("#")]
    return header, entries


def test_header_documents_llms_map_and_model_imports() -> None:
    """The header explains the purpose and where to find models."""
    header, _ = read_index()
    joined = "\n".join(header)
    assert "llms.txt" in joined
    assert "LLMs" in joined
    assert "from devopness.models import" in joined
    assert "operationId;METHOD;path;call;args" in joined


def test_entries_use_five_field_semicolon_format() -> None:
    """Every line has the documented five-field format and unique operationId."""
    _, entries = read_index()
    assert len(entries) == 230

    seen = set()
    for line in entries:
        fields = line.split(";")
        assert len(fields) == 5

        operation_id, method, path, call, args = fields
        assert re.fullmatch(r"\w+", operation_id)
        assert method in {
            "GET",
            "POST",
            "PUT",
            "PATCH",
            "DELETE",
            "HEAD",
            "OPTIONS",
            "TRACE",
        }
        assert path.startswith("/")
        assert call.startswith("devopness.")
        assert operation_id not in seen
        seen.add(operation_id)

        if args:
            for arg in args.split(", "):
                assert re.fullmatch(r"\w+:(path|query|body):[01]:.+", arg)


def test_indexes_top_level_nested_and_query_arguments() -> None:
    """Well-known operations resolve to their real SDK call paths."""
    _, entries = read_index()
    by_operation = {line.split(";")[0]: line for line in entries}

    assert (
        by_operation["addEnvironmentApplication"]
        == "addEnvironmentApplication;POST;/environments/{environment_id}/applications;devopness.applications.add_environment_application;environment_id:path:1:int, application_environment_create:body:1:ApplicationEnvironmentCreate | ApplicationEnvironmentCreatePlain"
    )
    assert (
        "devopness.teams.invitations.accept_team_invitation"
        in by_operation["acceptTeamInvitation"]
    )
    assert "token:query:0:str | None" in by_operation["acceptTeamInvitation"]

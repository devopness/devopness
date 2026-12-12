# AGENTS

Action-oriented guidance for AI agents and contributors working in `apps/api-docs`. For repository-wide rules, see the root [AGENTS.md](../../AGENTS.md).

## Commands

Node 22.18 or newer is required because the pipeline runs TypeScript directly; CI uses Node 24.

```bash
npm ci
npm run spec:build   # assemble and validate the spec
npm run spec:sync    # regenerate the shared SDK and docs JSON files
npm run dev          # serve the docs at http://localhost:9090
npm test             # Jest unit tests
npm run test:api     # Dredd tests; needs a live backend and credentials
```

The pipeline is in `scripts/pipeline.ts`; every npm script above is a thin alias for one stage. Run `node scripts/pipeline.ts <stage>` to execute or debug a single stage.

Run `npm run spec:sync` when spec sources change and commit both generated files. Run `npm run build` and `npm test` before opening a PR. CI runs the same stages.

## Layout

```
docs/spec/auto-generated/   # generated endpoints and models
docs/spec/descriptions/     # descriptions included in the published spec
docs/spec/api-docs.yaml     # tags and tag groups
src/                        # build scripts and Dredd hooks
```

Files under `docs/spec/auto-generated/` and `docs/build/` are generated. Do not hand-edit them.

Endpoint and model files under `docs/spec/auto-generated/` are regenerated from the API source. Contributors can change descriptions in `docs/spec/descriptions/` and tags in `docs/spec/api-docs.yaml`; report a missing or wrong endpoint in an issue so maintainers can regenerate the spec.

## Testing

`npm run spec:build` checks TypeScript, tags, model references, and Swagger validation. `npm test` runs the unit tests. Dredd calls a live Devopness backend and needs the credentials listed in `.env.example`; see [automated_testing.md](automated_testing.md). Contributors without backend access can still build and validate the spec.

## Spec conventions

- Path parameters use `{entity_type}_id`.
- Schema references use `#/components/schemas/{ObjectType}` (PascalCase).
- `operationId` names the action and entity, for example `addServerToProject`.

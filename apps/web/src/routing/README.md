# Routing Support

This folder holds shared code that supports the route files in `src/routes/`.

## What lives here

- Page wrappers and route guards
- Error and not-found screens used by routes
- Small routing helpers that do not belong to one route only

## How to work here

- Keep route-only UI inside `src/routes/`
- Move shared UI into `src/components/` when more than one area needs it
- Keep routing support code here when it is used by many routes

## Rules

- Do not add route files here
- Keep these helpers small and focused

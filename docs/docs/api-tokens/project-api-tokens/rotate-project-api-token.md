---
title: Rotate a Project API Token
links:
  overview:
  quickstart:
  previous: api-tokens/project-api-tokens/view-project-api-token
  next: api-tokens/project-api-tokens/revoke-project-api-token
  guides:
    - api-tokens/project-api-tokens/view-project-api-token
  featured:
required_permissions:
  - api_token:update
---

Replace a project token's secret without changing its name or role. Devopness MCP does not support token operations; rotate this token in the web app.

## Goal

Get a new token value and expiration date while keeping the same token record. The old secret stops working as soon as the rotation completes.

## Prerequisites

Only the organization owner can manage project API tokens.

## What you need

- The project API token you want to rotate
- An expiration date within one year from now

To rotate it:

1. Open the target project
2. Open `API Tokens`
3. Click `Rotate` for the token, or open the token details and use the `Rotate` submenu button
4. Choose a new expiration and submit
5. Copy the new token string before leaving the page

## Verify

- The details page shows the new expiration date
- Requests with the new token succeed and requests with the old token fail

## Common issues

- The token cannot be rotated: revoked tokens cannot be rotated; rotate an active or expired token instead
- The new token value is gone: rotations return the secret only once, so rotate again and copy it immediately

## What to do next

- [Revoke a Project API Token](/docs/api-tokens/project-api-tokens/revoke-project-api-token) when the token is no longer needed

---
title: Rotate a Personal Access Token
links:
  overview:
  quickstart:
  previous: api-tokens/personal-access-tokens/view-personal-access-token
  next: api-tokens/personal-access-tokens/revoke-personal-access-token
  guides:
    - api-tokens/personal-access-tokens/view-personal-access-token
  featured:
---

Replace the secret of one of your Personal Access Tokens without changing its name. Devopness MCP does not support token operations; rotate this token in the web app.

## Goal

Get a new token value and expiration date while keeping the same token. The old secret stops working as soon as the rotation completes.

## What you need

- Your own Personal Access Token that is not revoked
- An expiration date within one year from now

To rotate it:

1. Open `Personal Access Tokens`
2. Click `Rotate` for the token, or open the token details and use the `Rotate` submenu button
3. Choose a new expiration and submit
4. Copy the new token string before leaving the page

## Verify

- The details page shows the new expiration date
- Requests with the new token succeed and requests with the old token fail

## Common issues

- The token cannot be rotated: revoked tokens cannot be rotated; rotate an active or expired token instead
- The new token value is gone: rotations return the secret only once, so rotate again and copy it immediately

## What to do next

- [Revoke a Personal Access Token](/docs/api-tokens/personal-access-tokens/revoke-personal-access-token) when the token is no longer needed

<!--
Write in plain English that anyone can follow, including non-native speakers: short sentences, no jargon, no corporate lingo.
A reader who opens no files should know why this PR exists and what it does.
One problem per PR. Every section needs real content, kept to one to three short sentences or a short list of bullets. Be specific: name what changed, who it affects, or what you checked, and avoid vague statements like "improved performance" or "various fixes".
Put every command, log, and error output in a fenced code block, such as ```shell, instead of inline code in a sentence.

Title: a conventional commit that says what users get, not how the code changed.
Good (what users get):     fix(sdk-js): keep each client's own API token when an app uses several clients
Bad (how the code changed): fix(sdk-js): move token from a static to an instance field in ApiBaseService
-->

## Issues resolved by this PR
Closes #4055

## Problem and impact
The Python SDK README has redundant `# Retrieve current user details` comments that repeat the `get_user_me()` call. The repository requires comments to explain why or record decisions rather than describe obvious API usage.

## Evidence
Greptile code review flags these comments as "Comments repeat the code" at packages/sdks/python/README.md:224 and :248.

## Changes
Removed the redundant `# Retrieve current user details` comments from both the asynchronous and synchronous usage examples in packages/sdks/python/README.md. The context manager syntax already makes the purpose clear.

## Success criteria
Python SDK README comments no longer repeat code. The Greptile "Comments repeat the code" review flag is resolved.

## Why this approach
<!-- Anything you had to choose that the issue didn't already answer, and why you chose it. List only your final choices, not every step you tried. -->


## Verification
Ran `node .github/scripts/pr-validate-description.js` to confirm all required sections pass validation.

## Risks
Low: Only documentation comments are removed; no functional code changes.

## Follow-ups
<!-- Anything you left for later on purpose, and why. -->

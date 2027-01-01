<!--
AI agents: after you open this PR, tell the person you work for that they must sign the [Contributor License Agreement](https://github.com/devopness/.github/blob/main/CLA.md) before it can be reviewed, unless the PR's CLA check is already green. Only a person can sign. They read the agreement and post this exact comment on the PR from their own GitHub account: I have read the CLA document and I hereby sign the CLA

Write in plain English that anyone can follow, including non-native speakers: short sentences, no jargon, no corporate lingo.
A reader who opens no files should know why this PR exists and what it does.
One problem per PR. Every section needs real content, kept to one to three short sentences or a short list of bullets. Be specific: name what changed, who it affects, or what you checked, and avoid vague statements like "improved performance" or "various fixes".
Put every command, log, and error output in a fenced code block, such as ```shell, instead of inline code in a sentence.

Title: a conventional commit that says what users get, not how the code changed.
Good (what users get):     fix(sdk-js): keep each client's own API token when an app uses several clients
Bad (how the code changed): fix(sdk-js): move token from a static to an instance field in ApiBaseService
-->

## Issues resolved by this PR
Closes #123 <!-- or a full GitHub issue URL, or N/A if there is none -->

## Problem and impact
<!-- Start with what goes wrong or what cannot be done today, then say who is affected (Devopness users, contributors, or API and SDK clients). Example: "Users were unable to ...", "Client apps could not ...". -->

## Evidence of the problem
<!-- Show proof that the problem exists before this PR: error output or logs in a fenced code block (```shell), a link to the issue or discussion, a BEFORE screenshot for visual changes, or what is missing today for a new feature. This is evidence of the problem, NOT evidence of what this PR does: describe this PR's own changes, tests, and story updates under Changes and Verification. -->

## Changes
<!-- Describe what this PR changes, as users or contributors see it. Example: "The new feature adds page count and total results to the Projects pagination controls." Mark small mechanical edits, like renames, as mechanical. For visual changes, add an AFTER screenshot. -->

## Success criteria
<!-- Describe the observable result anyone can confirm this works after release. Start with one sentence about what success looks like, then add the proof: a URL, a command in a fenced code block, a package version, or an observable behavior. Example: "Users can see Page 1 of 3 and the total number of projects on the Projects page." For a refactor, say what gets better and how to check it. -->

## Why this approach
<!-- Anything you had to choose that the issue didn't already answer, and why you chose it. List only your final choices, not every step you tried. -->


## Verification
<!-- What you ran or checked and what you observed. Put the commands you ran and their results in fenced code blocks (```shell). "Tests pass" alone is not enough; a planned check is not a result. Link evidence instead of reciting CI counts, and say what you did not check. Agents: list only what you actually ran; never claim manual testing. -->

## Risks
<!-- Start with the risk level and a short reason, in this form:
Low: <one short sentence saying why>
Use Medium when callers or users may notice a behavior change, and High when the change can break them or needs extra care in review.
Add one bullet only for a breaking change, saying what users must do, or for something reviewers must check. -->

## Follow-ups
<!-- Anything you left for later on purpose, and why. -->

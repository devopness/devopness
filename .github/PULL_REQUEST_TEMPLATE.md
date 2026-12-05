<!--
Stands on its own: a reader who opens no files knows why this PR exists and what it does.
Length tracks the change; a section you have nothing for gets "None". One problem per PR.

Title: conventional commit naming the outcome for the person affected, not the implementation.
Good: fix(sdk-js): keep each client's token when several clients are used
Bad:  fix(sdk-js): move credentials out of ApiBaseService statics
-->

Closes #123 <!-- or a full GitHub issue URL, or N/A -->

## Problem
<!-- First line: what is different for a person, and who they are. A fix says what breaks; a feature says what someone can now do; a chore says who is blocked. -->

## Evidence
<!-- Error output, screenshot, link, and where/when it was seen. "None" for features or chores. -->

## Impact
<!-- Who is affected and how much. Name any required action or breaking change. Optional for refactors and chores. -->

## Changes
<!-- Each change a person can notice: what they now see or do differently. Mark the rest as mechanical. Screenshots for UI.
Why this approach: one line on the decision the diff can't show. -->

## Verification
<!-- What you ran or checked and what you observed. "Tests pass" alone is not enough; a planned check is not a result. Link evidence instead of reciting CI counts, and say what you did not check. Agents: list only what you actually ran; never claim manual testing. -->

## Success criteria
<!-- After release, how anyone can confirm this works: a URL, a command, a package version, an observable behavior. Verification above is what you checked before merge; this is what proves it in the real world. "None" only for mechanical changes with no observable effect. -->

## Risks
<!-- What could break, and what reviewers should check. "None" if trivial. -->
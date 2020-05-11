# Git Patterns

## TL;DR

This repo adopts the `git-flow` branching model and naming conventions.

If you are not familiar with the `git-flow` branching model, please read:

1. [The original full article from Vincent Driessen](https://nvie.com/posts/a-successful-git-branching-model/)
2. [This tutorial from Atlassian team](https://www.atlassian.com/git/tutorials/comparing-workflows/gitflow-workflow) that also does a great job explaining how `git-flow` branching model works

## 1 Branching

We follow git-flow so we have the following definitions:

- `master`: Production branch did not start yet.
- `devel`:  Staging branch with the latest development version.
- `feature_branch`: Branch containing new features to be added to `devel`.
- `hotfix_branch`: For critical bug solving.

---

## 2  Our patterns

### 2.1 Action Types

Action Types are used to clearly define what is your purpose with a `feature_branch` or `commit`. 
We have the following `ACTION_TYPE`'s:

- `fea` - New functionality
- `enh` - Enhance for an existing feature
- `fix` - Fixes a feature
- `ref` - Refactors code
- `oth` - Other (moving files, renaming, updating readme)

### 2.2 Commits

Commits should follow the parrtern: `upper([ACTION_TYPE]): [Commit Action Message]`

**Example:** `ENH: add new button colors`

### 2.3 Branches

Branches should follow the parrtern: `[ACTION_TYPE]/add-my-awesome-feature`

**Example:** `FEA: Card component`

---

## 3 Merge Request

If you want to merge new code within the devel branch you need to open a new `Merge Request` at gitlab.

The `MR` should follow this model:

- Title
- Task description:
  - How did you solve your task?
  - References.
  - Important notes about your issue or solution.

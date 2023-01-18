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

### 2.1 Commits

When writing commit messages we adhere as much as possible to the patterns suggested by [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/#summary).
This convention has a set of rules to make the commit messages more meaningful and easier to read.

The based pattern of commit message is:  `<type>: <description of commit>`
**Example:** `feat: change the color of main theme to red`

We use mainly the types: `build`, `ci`, `chore`, `docs`, `feat`, `fix`. 
To understand more deeply the meaning of each commit type, please refer to the documentation at
[the Conventional Commits website](https://www.conventionalcommits.org/en/v1.0.0/#summary)

Please avoid the usage of `--amend` commit parameter.
It's important to maintain the individual commits, based on our merging strategy, and therefore modifying previous commits is not considered a good practice.

As pointed out on official [git commit documentation](https://git-scm.com/docs/git-commit):
> You should understand the implications of rewriting history if you amend a commit that has already been published. (See the "RECOVERING FROM UPSTREAM REBASE" section in git-rebase[1].)

### 2.2 Branches

Branches should follow the pattern: `<type>/add-my-awesome-feature`

**Example:** `feat/insert-card-component`

---

## 3 Merge Request

If you want to merge new code within the devel branch you need to open a new `Merge Request` at gitlab.

We adopt the `squash and merge` merging strategy, that automatically rebase all branch commits into a single commit when merging a merge request.
It's very important to keep each change in individual commits to its original branch/pull request, and add a clear and meaningful title to each merge request.
When squashing a merge request the merge request title it's going to be the real commit message that will be added to the repository commit history.

The `MR` should follow this model:

- Title
- Task description:
  - How did you solve your task?
  - References.
  - Important notes about your issue or solution.

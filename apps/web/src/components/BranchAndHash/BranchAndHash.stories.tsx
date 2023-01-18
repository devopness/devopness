import BranchAndHash from '.'

export default {
  title: 'BranchAndHash',
  component: BranchAndHash,
}

export const Default = {
  args: {
    commit: {
      branch: 'devel',
      hash: 'f414c5ca2bcf8660dc99a7ffe9264d289e5577fc',
      url: 'https://gitlab.com/devopness/devopness-web-app/-/commit/1a2f0dd893e3af6d87823bfe345176e552a7c6e0',
      message: 'This is a commit message',
    },
    maxDisplayCharacters: 8,
    toolTipKey: 'teste',
    toolTipTitle: 'This is a title',
  },
}

import { SourceAndHash } from '.'

export default {
  title: 'SourceAndHash',
  component: SourceAndHash,
}

export const Default = {
  args: {
    commit: {
      hash: 'f414c5ca2bcf8660dc99a7ffe9264d289e5577fc',
      url: 'https://gitlab.com/devopness/devopness-web-app/-/commit/1a2f0dd893e3af6d87823bfe345176e552a7c6e0',
      message: 'This is a commit message',
    },
    deployment: {
      source_type: 'branch',
      source_ref: 'main',
    },
    maxDisplayCharacters: 8,
    tooltipOptions: {
      title: 'This is a title',
    },
  } satisfies Parameters<typeof SourceAndHash>[0],
}

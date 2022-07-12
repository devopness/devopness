import React from 'react'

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
    },
    maxDisplayCharacters: 8,
  },
}

import React from 'react'

import Link from '../Link'
import Tooltip from '../Tooltip'
import { BranchAndHashSpan } from './styled'

interface BranchAndHashProps {
  commit: {
    branch: string
    hash: string
    url: string
    message: string
  }
  toolTipKey: string
  toolTipTitle?: string
  maxDisplayCharacters?: number
}

export function BranchAndHash(props: BranchAndHashProps) {
  let { commit, maxDisplayCharacters, toolTipKey, toolTipTitle } = props

  toolTipTitle = !toolTipTitle ? commit.message : toolTipTitle

  if (!maxDisplayCharacters) maxDisplayCharacters = 8

  let hash
  let branch

  hash = commit.hash.slice(0, maxDisplayCharacters)

  branch =
    commit.branch.length >= 25
      ? `${commit.branch.slice(0, 25)}...`
      : commit.branch

  return (
    <Tooltip
      key={toolTipKey}
      title={<>{toolTipTitle}</>}
    >
      <Link
        target="_blank"
        isExternalUrl
        to={commit.url}
      >
        <BranchAndHashSpan withEllipsis>{branch}</BranchAndHashSpan>
        <BranchAndHashSpan>({hash})</BranchAndHashSpan>
      </Link>
    </Tooltip>
  )
}

export default BranchAndHash

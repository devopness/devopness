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

export function BranchAndHash({
  commit,
  maxDisplayCharacters = 8,
  toolTipKey,
  toolTipTitle,
}: BranchAndHashProps) {
  const hash = commit.hash.slice(0, maxDisplayCharacters)
  const branch =
    commit.branch.length >= 25
      ? `${commit.branch.slice(0, 25)}...`
      : commit.branch

  return (
    <Tooltip
      key={toolTipKey}
      title={<>{toolTipTitle || commit.message}</>}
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

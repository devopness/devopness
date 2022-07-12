import React from 'react'

import { BranchAndHashSpan } from './styled'

interface BranchAndHashProps {
  commit: {
    branch: string
    hash: string
  }
  maxDisplayCharacters?: number
}

export function BranchAndHash(props: BranchAndHashProps) {
  let { commit, maxDisplayCharacters } = props

  if (!maxDisplayCharacters) maxDisplayCharacters = 8

  let hash
  let branch

  hash = commit.hash.slice(0, maxDisplayCharacters)

  branch =
    commit.branch.length >= 25
      ? `${commit.branch.slice(0, 25)}...`
      : commit.branch

  return (
    <>
      <BranchAndHashSpan withEllipsis>{branch}</BranchAndHashSpan>
      <BranchAndHashSpan>({hash})</BranchAndHashSpan>
    </>
  )
}

export default BranchAndHash

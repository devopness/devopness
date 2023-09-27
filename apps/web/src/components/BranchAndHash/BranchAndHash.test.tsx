import '@testing-library/jest-dom'
import React from 'react'

import { render, screen } from '@testing-library/react'

import BranchAndHashComponent from '.'

describe('BranchAndHash', () => {
  const MockCommit = {
    branch: 'devel',
    hash: 'f414c5ca2bcf8660dc99a7ffe9264d289e5577fc',
    url: 'https://gitlab.com/devopness/devopness-web-app/-/commit/1a2f0dd893e3af6d87823bfe345176e552a7c6e0',
    message: 'This is a commit message',
  }

  it('render branch correctly with marginRight', () => {
    render(
      <BranchAndHashComponent
        toolTipKey={'teste'}
        commit={MockCommit}
      />
    )

    const expectedText = screen.getByText('devel')
    const expectedEllipsis = getComputedStyle(expectedText)

    expect(expectedText).toBeInTheDocument()
    expect(expectedEllipsis.marginRight).toBe('5px')
  })

  it('render hash correctly without maxDisplayCharacters (default is 8 characters)', () => {
    render(
      <BranchAndHashComponent
        toolTipKey={'teste'}
        commit={MockCommit}
      />
    )

    const expectedText = screen.getByText('(f414c5ca)')
    const expectedEllipsis = getComputedStyle(expectedText)

    expect(expectedText).toBeInTheDocument()
    expect(expectedEllipsis.marginRight).toBe('0px')
  })

  it('render hash correctly with 4 characters', () => {
    render(
      <BranchAndHashComponent
        maxDisplayCharacters={4}
        toolTipKey={'teste'}
        commit={MockCommit}
      />
    )

    const expectedText = screen.getByText('(f414)')
    const expectedEllipsis = getComputedStyle(expectedText)

    expect(expectedText).toBeInTheDocument()
    expect(expectedEllipsis.marginRight).toBe('0px')
  })

  it('render hash correctly with 40 characters', () => {
    render(
      <BranchAndHashComponent
        maxDisplayCharacters={40}
        toolTipKey={'teste'}
        commit={MockCommit}
      />
    )

    const expectedText = screen.getByText(
      '(f414c5ca2bcf8660dc99a7ffe9264d289e5577fc)'
    )
    const expectedEllipsis = getComputedStyle(expectedText)

    expect(expectedText).toBeInTheDocument()
    expect(expectedEllipsis.marginRight).toBe('0px')
  })
})

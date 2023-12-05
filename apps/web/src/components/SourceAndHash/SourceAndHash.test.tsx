import '@testing-library/jest-dom'
import React from 'react'

import { render, screen } from '@testing-library/react'

import { SourceAndHash } from '.'

const OPTIONS = {
  commit: {
    hash: 'f414c5ca2bcf8660dc99a7ffe9264d289e5577fc',
    url: 'https://gitlab.com/devopness/devopness-web-app/-/commit/1a2f0dd893e3af6d87823bfe345176e552a7c6e0',
    message: 'This is a commit message',
  },
  deployment: {
    source_type: 'branch',
    source_ref: 'devel',
  },
} satisfies Parameters<typeof SourceAndHash>[0]

describe('SourceAndHash', () => {
  it('render branch correctly with marginRight', () => {
    render(<SourceAndHash {...OPTIONS} />)

    const expectedText = screen.getByText('(devel)')

    expect(expectedText).toBeInTheDocument()
  })

  it('render hash correctly without maxDisplayCharacters (default is 8 characters)', () => {
    render(<SourceAndHash {...OPTIONS} />)

    const expectedText = screen.getByText('f414c5ca')

    expect(expectedText).toBeInTheDocument()
  })

  it('render hash correctly with 4 characters', () => {
    render(
      <SourceAndHash
        {...OPTIONS}
        maxDisplayCharacters={4}
      />
    )

    const expectedText = screen.getByText('f414')

    expect(expectedText).toBeInTheDocument()
  })

  it('render hash correctly with 40 characters', () => {
    render(
      <SourceAndHash
        {...OPTIONS}
        maxDisplayCharacters={40}
      />
    )

    const expectedText = screen.getByText(
      'f414c5ca2bcf8660dc99a7ffe9264d289e5577fc'
    )

    expect(expectedText).toBeInTheDocument()
  })
})

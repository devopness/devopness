import React from 'react'

import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'

import LinkComponent from '.'

const MockLink = {
  href: 'https://www.devopness.com',
}

describe('Link', () => {
  it('render correctly', () => {
    render(
      <LinkComponent
        isExternalUrl
        to={MockLink.href}
      >
        LinkComponent
      </LinkComponent>
    )

    const expectedText = screen.getByText('LinkComponent')
    expect(expectedText).toBeInTheDocument()
  })

  it('render correctly without props.children', () => {
    render(
      <LinkComponent
        isExternalUrl
        to={MockLink.href}
      />
    )

    const expectedText = screen.getByText('https://www.devopness.com')
    expect(expectedText).toBeInTheDocument()
  })

  it('render correctly with primary color', () => {
    render(
      <LinkComponent
        color="purple.800"
        isExternalUrl
        to={MockLink.href}
      />
    )

    const expectedText = screen.getByText('https://www.devopness.com')

    expect(expectedText).toBeInTheDocument()
  })

  it('render correctly with secondary color', () => {
    render(
      <LinkComponent
        color="blue.950"
        isExternalUrl
        to={MockLink.href}
      />
    )

    const expectedText = screen.getByText('https://www.devopness.com')

    expect(expectedText).toBeInTheDocument()
  })

  it('render correctly with 13px font-size', () => {
    render(
      <LinkComponent
        fontSize="13px"
        isExternalUrl
        to={MockLink.href}
      />
    )

    const expectedText = screen.getByText('https://www.devopness.com')

    expect(expectedText).toBeInTheDocument()
  })

  it('render correctly with 14px font-size', () => {
    render(
      <LinkComponent
        fontSize="14px"
        isExternalUrl
        to={MockLink.href}
      />
    )

    const expectedText = screen.getByText('https://www.devopness.com')

    expect(expectedText).toBeInTheDocument()
  })

  it('render correctly with fontWeight normal', () => {
    render(
      <LinkComponent
        fontWeight="normal"
        isExternalUrl
        to={MockLink.href}
      />
    )

    const expectedText = screen.getByText('https://www.devopness.com')

    expect(expectedText).toBeInTheDocument()
  })
  it('render correctly with fontWeight bold', () => {
    render(
      <LinkComponent
        fontWeight="bold"
        isExternalUrl
        to={MockLink.href}
      />
    )

    const expectedText = screen.getByText('https://www.devopness.com')

    expect(expectedText).toBeInTheDocument()
  })
  it('render correctly with new style', () => {
    render(
      <LinkComponent
        style={{
          color: 'red',
          backgroundColor: 'blue',
        }}
        isExternalUrl
        to={MockLink.href}
      />
    )

    const expectedText = screen.getByText('https://www.devopness.com')

    expect(expectedText).toBeInTheDocument()
  })
})

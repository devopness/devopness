import React from 'react'
import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'

import LinkComponent from '.'
import { getColor } from 'src/helpers/theme'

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
        color="primary"
        isExternalUrl
        to={MockLink.href}
      />
    )

    const expectedText = screen.getByText('https://www.devopness.com')

    const expectedStyle = getComputedStyle(expectedText)

    expect(expectedText).toBeInTheDocument()
    expect(expectedStyle.color).toBe(hexToRgb(getColor('primary').slice(1)))
  })

  it('render correctly with secondary color', () => {
    render(
      <LinkComponent
        color="secondary"
        isExternalUrl
        to={MockLink.href}
      />
    )

    const expectedText = screen.getByText('https://www.devopness.com')

    const expectedStyle = getComputedStyle(expectedText)

    expect(expectedText).toBeInTheDocument()
    expect(expectedStyle.color).toBe(hexToRgb(getColor('secondary').slice(1)))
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

    const expectedStyle = getComputedStyle(expectedText)

    expect(expectedText).toBeInTheDocument()
    expect(expectedStyle.fontSize).toBe('13px')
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

    const expectedStyle = getComputedStyle(expectedText)

    expect(expectedText).toBeInTheDocument()
    expect(expectedStyle.fontSize).toBe('14px')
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

    const expectedStyle = getComputedStyle(expectedText)

    expect(expectedText).toBeInTheDocument()
    expect(expectedStyle.fontWeight).toBe('normal')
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

    const expectedStyle = getComputedStyle(expectedText)

    expect(expectedText).toBeInTheDocument()
    expect(expectedStyle.fontWeight).toBe('bold')
  })
  it('render correctly with new style', () => {
    render(
      <LinkComponent
        style={{ color: 'red', backgroundColor: 'blue' }}
        isExternalUrl
        to={MockLink.href}
      />
    )

    const expectedText = screen.getByText('https://www.devopness.com')

    const expectedStyle = getComputedStyle(expectedText)

    expect(expectedText).toBeInTheDocument()
    expect(expectedStyle.color).toBe('red')
    expect(expectedStyle.backgroundColor).toBe('blue')
  })
})

function hexToRgb(hex: string) {
  var bigint = parseInt(hex, 16)
  var r = (bigint >> 16) & 255
  var g = (bigint >> 8) & 255
  var b = bigint & 255

  return `rgb(${r}, ${g}, ${b})`
}

import React from 'react'

import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'

import { Popover } from '.'

const MockPopover = {
  href: 'https://www.devopness.com',
  title: 'Mock Popover',
}

describe('Link', () => {
  it.each([
    {
      isOpen: true,
    },
    {
      isOpen: false,
    },
  ])('render correctly when isOpen = $isOpen', ({ isOpen }) => {
    render(
      <Popover
        open={isOpen}
        anchorReference="anchorPosition"
        anchorPosition={{
          top: 200,
          left: 400,
        }}
        title={MockPopover.title}
      >
        <iframe src={MockPopover.href} />
      </Popover>
    )

    const expectedText = screen.queryByText('Mock Popover')

    if (isOpen) {
      expect(expectedText).toBeInTheDocument()
    } else {
      expect(expectedText).toBeNull()
    }
  })

  it.each([
    {
      isOpen: true,
    },
    {
      isOpen: false,
    },
  ])(
    'render correctly without props.children when isOpen = $isOpen',
    ({ isOpen }) => {
      render(
        <Popover
          open={isOpen}
          anchorReference="anchorPosition"
          anchorPosition={{
            top: 200,
            left: 400,
          }}
          title={MockPopover.title}
        />
      )

      const expectedText = screen.queryByText('Mock Popover')

      if (isOpen) {
        expect(expectedText).toBeInTheDocument()
      } else {
        expect(expectedText).toBeNull()
      }
    }
  )

  it('render the correct styling', () => {
    const { getByTestId } = render(
      <Popover
        open={true}
        anchorReference="anchorPosition"
        anchorPosition={{
          top: 200,
          left: 400,
        }}
        title={MockPopover.title}
      >
        <iframe src={MockPopover.href} />
      </Popover>
    )

    const header = getByTestId('popover-header')
    expect(header).toHaveStyle('border-color: #f6f6f6')

    const title = getByTestId('popover-title')
    expect(title).toHaveStyle('color: #2e364e')
  })
})

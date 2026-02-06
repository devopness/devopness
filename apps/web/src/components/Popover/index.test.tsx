import React from 'react'

import '@testing-library/jest-dom'

import { render, screen, waitFor } from '@testing-library/react'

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
  ])('render correctly when isOpen = $isOpen', async ({ isOpen }) => {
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

    // Wait for the IconLoader button to load (it uses dynamic import)
    if (isOpen) {
      await waitFor(() => {
        expect(screen.getByRole('button')).toBeInTheDocument()
      })
    }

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
    async ({ isOpen }) => {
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

      // Wait for the IconLoader button to load (it uses dynamic import)
      if (isOpen) {
        await waitFor(() => {
          expect(screen.getByRole('button')).toBeInTheDocument()
        })
      }

      const expectedText = screen.queryByText('Mock Popover')

      if (isOpen) {
        expect(expectedText).toBeInTheDocument()
      } else {
        expect(expectedText).toBeNull()
      }
    }
  )

  it('render the correct styling', async () => {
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

    // Wait for the IconLoader button to load (it uses dynamic import)
    await waitFor(() => {
      expect(screen.getByRole('button')).toBeInTheDocument()
    })

    const header = getByTestId('popover-header')
    expect(header).toHaveStyle('border-color: #f6f6f6')

    const title = getByTestId('popover-title')
    expect(title).toHaveStyle('color: #2e364e')
  })
})

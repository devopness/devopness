import '@testing-library/jest-dom'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'

import { NavigationLink } from '../NavigationLink'
import { AccordionExpand } from './AccordionExpand'

describe('AccordionExpand', () => {
  const items = [
    { label: 'Option 1', onClick: vi.fn() },
    { label: 'Option 2', url: '/test' },
    { label: 'Disabled Option', isDisabled: true },
  ]

  it('renders the label', () => {
    render(
      <AccordionExpand
        label="Test Accordion"
        items={items}
        navigationComponent={NavigationLink}
      />
    )
    expect(screen.getByText('Test Accordion')).toBeInTheDocument()
  })

  it('expands and shows items on click', () => {
    render(
      <AccordionExpand
        label="Test Accordion"
        items={items}
        navigationComponent={NavigationLink}
      />
    )
    fireEvent.click(screen.getByText('Test Accordion'))
    expect(screen.getByText('Option 1')).toBeInTheDocument()
  })

  it('calls onClick for enabled item', () => {
    const onClick = vi.fn()
    render(
      <AccordionExpand
        label="Test Accordion"
        items={[{ label: 'Option 1', onClick }]}
      />
    )
    fireEvent.click(screen.getByText('Test Accordion'))
    fireEvent.click(screen.getByText('Option 1'))
    expect(onClick).toHaveBeenCalled()
  })

  it('does not call onClick for disabled item', () => {
    const onClick = vi.fn()
    render(
      <AccordionExpand
        label="Test Accordion"
        items={[{ label: 'Disabled Option', onClick, isDisabled: true }]}
      />
    )
    fireEvent.click(screen.getByText('Test Accordion'))
    fireEvent.click(screen.getByText('Disabled Option'))
    expect(onClick).not.toHaveBeenCalled()
  })

  it('blocks navigation when item with url is disabled', () => {
    render(
      <AccordionExpand
        label="Test Accordion"
        items={[{ label: 'Disabled Link', url: '/test', isDisabled: true }]}
        navigationComponent={NavigationLink}
      />
    )
    fireEvent.click(screen.getByText('Test Accordion'))

    const isNavigationAllowed = fireEvent.click(
      screen.getByText('Disabled Link')
    )

    expect(isNavigationAllowed).toBe(false)
  })

  it('allows navigation when item with url is enabled', () => {
    render(
      <AccordionExpand
        label="Test Accordion"
        items={[{ label: 'Enabled Link', url: '/test' }]}
        navigationComponent={NavigationLink}
      />
    )
    fireEvent.click(screen.getByText('Test Accordion'))

    const isNavigationAllowed = fireEvent.click(
      screen.getByText('Enabled Link')
    )

    expect(isNavigationAllowed).toBe(true)
  })

  it('does not render a navigation link or external icon for a disabled item with url', () => {
    const { container } = render(
      <AccordionExpand
        label="Test Accordion"
        items={[{ label: 'Disabled Link', url: '/test', isDisabled: true }]}
        navigationComponent={NavigationLink}
      />
    )
    fireEvent.click(screen.getByText('Test Accordion'))

    expect(screen.getByText('Disabled Link')).toBeInTheDocument()
    expect(container.querySelector('a')).toBeNull()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(
      container.querySelector('svg[aria-label="openInNewWindow"]')
    ).not.toBeInTheDocument()
  })

  it('renders a navigation link and external icon for an enabled item with url', () => {
    const { container } = render(
      <AccordionExpand
        label="Test Accordion"
        items={[{ label: 'Enabled Link', url: '/test' }]}
        navigationComponent={NavigationLink}
      />
    )
    fireEvent.click(screen.getByText('Test Accordion'))

    expect(screen.getByRole('link')).toHaveAttribute('href', '/test')
    expect(
      container.querySelector('svg[aria-label="openInNewWindow"]')
    ).toBeInTheDocument()
  })
})

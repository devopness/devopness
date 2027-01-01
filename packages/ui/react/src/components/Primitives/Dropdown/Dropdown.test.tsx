import '@testing-library/jest-dom'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import type { KeyboardEvent as ReactKeyboardEvent } from 'react'

import { Dropdown } from '.'
import { getColor } from 'src/colors'

describe('Dropdown', () => {
  /**
   * userEvent provides a more realistic way to simulate user interactions compared to fireEvent.
   * It performs multiple events that happen in a real browser (e.g., mouseOver, mouseMove, mouseDown,
   * mouseUp, click for a click event).
   *
   * Benefits:
   * - Handles state updates automatically (no explicit act() needed)
   * - More closely simulates real user behavior
   * - Includes built-in timing for events
   * - Maintains a cleaner test setup than fireEvent or manual act() wrapping
   *
   * Sequential events work reliably because userEvent:
   * - Waits for previous events to complete before starting new ones
   * - Ensures React state updates and re-renders are finished
   * - Includes proper event timing and debouncing
   *
   * Considerations:
   * - Slightly slower test execution (due to more realistic event simulation)
   * - Must use async/await syntax for all interactions
   *
   * @example
   * // Instead of:
   * fireEvent.click(element)
   * // or
   * act(() => { fireEvent.click(element) })
   *
   * // Use:
   * await user.click(element)
   *
   * // Sequential events just work:
   * await user.click(openButton)
   * await user.click(menuItem)
   *
   * @see https://testing-library.com/docs/user-event/intro/
   */
  const user = userEvent.setup()

  describe('menu header', () => {
    it('renders header correctly when `header` props is passed', async () => {
      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          header="Recent organizations"
          options={[{ label: 'Organization' }]}
        />
      )

      await user.click(screen.getByText('Menu'))

      const header = screen.getByText('Recent organizations')
      expect(header).toHaveTextContent('Recent organizations')
      expect(header).toHaveAttribute('role', 'presentation')
      expect(header).not.toHaveAttribute('data-dropdown-option')
      expect(header).toHaveStyle({ color: getColor('blue.800') })
      expect(
        screen.queryByRole('menuitem', { name: 'Recent organizations' })
      ).not.toBeInTheDocument()
      expect(
        screen.getByRole('menuitem', { name: 'Organization' })
      ).toBeInTheDocument()
    })

    it('does not render header when `header` props is not passed', async () => {
      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[{ label: 'Organization' }]}
        />
      )

      await user.click(screen.getByText('Menu'))

      expect(screen.queryByTestId('dropdown-header')).not.toBeInTheDocument()
    })
  })

  describe('badges', () => {
    it('renders icon badge correctly', async () => {
      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[
            {
              label: 'Option',
              badge: {
                icon: true,
                name: 'add',
                size: 12,
                backgroundColor: getColor('blue.100'),
                color: 'white',
              },
            },
          ]}
        />
      )

      await user.click(screen.getByText('Menu'))

      const icon = screen.getByTestId('option-0-badge')
      expect(icon).toBeInTheDocument()
      expect(icon.closest('span')).toHaveStyle({
        backgroundColor: getColor('blue.100'),
      })
      expect(screen.getByLabelText('add')).toHaveStyle({
        color: 'rgb(255, 255, 255)',
      })
    })

    it('renders icon badge with default size', async () => {
      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[
            {
              label: 'Option',
              badge: {
                icon: true,
                name: 'add',
                backgroundColor: getColor('blue.100'),
                color: 'white',
              },
            },
          ]}
        />
      )

      await user.click(screen.getByText('Menu'))

      const icon = screen.getByTestId('option-0-badge')
      expect(icon).toBeInTheDocument()
      expect(screen.getByLabelText('add')).toHaveAttribute('height', '12')
      expect(screen.getByLabelText('add')).toHaveAttribute('width', '12')
    })

    it('renders letter badge correctly', async () => {
      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[
            {
              label: 'Option',
              badge: {
                backgroundColor: 'red',
                color: 'white',
              },
            },
          ]}
        />
      )

      await user.click(screen.getByText('Menu'))

      expect(screen.getByText('O')).toBeInTheDocument()
    })
  })

  describe('interactions', () => {
    it('calls onSelect when option is clicked', async () => {
      const onSelect = vi.fn()
      const option = { label: 'Option 1' }

      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[option]}
          onSelect={onSelect}
        />
      )

      await user.click(screen.getByText('Menu'))
      await user.click(screen.getByText('Option 1'))

      expect(onSelect).toHaveBeenCalledWith(option)
    })

    it('calls onToggle when dropdown is opened/closed', async () => {
      const onToggle = vi.fn()

      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[{ label: 'Option' }]}
          onToggle={onToggle}
        />
      )

      await user.click(screen.getByText('Menu'))

      expect(onToggle).toHaveBeenCalled()
    })

    it('calls option onClick handler when provided', async () => {
      const onSelect = vi.fn()
      const onClick = vi.fn()

      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[{ label: 'Custom Click', onClick }]}
          onSelect={onSelect}
        />
      )

      await user.click(screen.getByText('Menu'))

      await user.click(screen.getByText('Custom Click'))
      expect(onClick).toHaveBeenCalled()
      expect(onSelect).not.toHaveBeenCalled()
    })

    it('handles disabled options', async () => {
      const onSelect = vi.fn()

      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[{ label: 'Disabled Option', isDisabled: true }]}
          onSelect={onSelect}
        />
      )

      await user.click(screen.getByText('Menu'))
      await user.click(screen.getByText('Disabled Option'))

      expect(onSelect).not.toHaveBeenCalled()
    })
  })

  describe('keyboard navigation', () => {
    const pressKey = (key: string) =>
      fireEvent.keyDown(document.activeElement as HTMLElement, { key })

    it('moves focus with arrow keys, skips disabled options, and wraps', async () => {
      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[
            { label: 'First' },
            { label: 'Disabled', isDisabled: true },
            { label: 'Second' },
            { label: 'Third' },
          ]}
        />
      )

      await user.click(screen.getByText('Menu'))
      pressKey('ArrowDown')

      expect(screen.getByText('First').closest('div')).toHaveFocus()

      pressKey('ArrowDown')
      expect(screen.getByText('Second').closest('div')).toHaveFocus()

      pressKey('ArrowDown')
      expect(screen.getByText('Third').closest('div')).toHaveFocus()

      pressKey('ArrowDown')
      expect(screen.getByText('First').closest('div')).toHaveFocus()

      pressKey('ArrowUp')
      expect(screen.getByText('Third').closest('div')).toHaveFocus()
    })

    it('moves focus between enabled links and skips disabled links', async () => {
      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[
            {
              label: 'Disabled first',
              url: '/disabled-first',
              isDisabled: true,
            },
            { label: 'First link', url: '/first' },
            {
              label: 'Disabled middle',
              url: '/disabled-middle',
              isDisabled: true,
            },
            { label: 'Second link', url: '/second' },
            { label: 'Disabled last', url: '/disabled-last', isDisabled: true },
          ]}
        />
      )

      await user.click(screen.getByText('Menu'))
      pressKey('ArrowDown')

      expect(screen.getByText('First link').closest('a')).toHaveFocus()

      pressKey('ArrowDown')
      expect(screen.getByText('Second link').closest('a')).toHaveFocus()

      pressKey('ArrowDown')
      expect(screen.getByText('First link').closest('a')).toHaveFocus()

      pressKey('ArrowUp')
      expect(screen.getByText('Second link').closest('a')).toHaveFocus()
    })

    it('preserves Tab order and skips disabled options', async () => {
      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[
            { label: 'Disabled action', isDisabled: true },
            { label: 'First action' },
            { label: 'Disabled link', url: '/disabled', isDisabled: true },
            { label: 'Second action' },
            { label: 'Link', url: '/link' },
          ]}
        />
      )

      await user.click(screen.getByText('Menu'))
      await user.tab()

      expect(screen.getByText('First action').closest('div')).toHaveFocus()

      await user.tab()
      expect(screen.getByText('Second action').closest('div')).toHaveFocus()

      await user.tab()
      expect(screen.getByText('Link').closest('a')).toHaveFocus()
    })

    it('returns focus to the trigger when Escape closes the dropdown', async () => {
      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[{ label: 'First' }, { label: 'Second' }]}
        />
      )

      const trigger = screen.getByTestId('dropdown-button')
      await user.click(trigger)
      pressKey('ArrowDown')

      expect(screen.getByText('First').closest('div')).toHaveFocus()

      await user.keyboard('{Escape}')

      await waitFor(() => {
        expect(trigger).toHaveFocus()
        expect(screen.queryByText('First')).not.toBeInTheDocument()
      })
    })

    it('activates a focused action option with Enter', async () => {
      const onSelect = vi.fn()
      const option = { label: 'Enter Action' }

      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[option]}
          onSelect={onSelect}
        />
      )

      await user.click(screen.getByText('Menu'))
      pressKey('ArrowDown')
      pressKey('Enter')

      await waitFor(() => {
        expect(onSelect).toHaveBeenCalledTimes(1)
        expect(onSelect).toHaveBeenCalledWith(option)
      })
    })

    it('activates a focused action option with Space without scrolling', async () => {
      const onSelect = vi.fn()
      const onClick = vi.fn()
      const keyDownEvents: KeyboardEvent[] = []
      const captureKeyDown = (event: KeyboardEvent) => {
        keyDownEvents.push(event)
      }
      document.addEventListener('keydown', captureKeyDown)

      try {
        render(
          <Dropdown
            id="test-dropdown"
            anchorType="button"
            label="Menu"
            options={[{ label: 'Space Action', onClick }]}
            onSelect={onSelect}
          />
        )

        await user.click(screen.getByText('Menu'))
        pressKey('ArrowDown')
        pressKey(' ')

        await waitFor(() => {
          expect(onClick).toHaveBeenCalledTimes(1)
        })
        expect(onSelect).not.toHaveBeenCalled()

        const spaceEvent = keyDownEvents[keyDownEvents.length - 1]
        expect(spaceEvent.key).toBe(' ')
        expect(spaceEvent.defaultPrevented).toBe(true)
      } finally {
        document.removeEventListener('keydown', captureKeyDown)
      }
    })

    it('activates a focused link option with Enter and calls onSelect once', async () => {
      const onSelect = vi.fn()
      const linkOnClick = vi.fn()
      const option = {
        label: 'Enter Link',
        url: '/enter-link',
        linkProps: { onClick: linkOnClick },
      }
      const clickEvents: Event[] = []
      const captureClick = (event: Event) => {
        clickEvents.push(event)
      }
      document.addEventListener('click', captureClick)

      try {
        render(
          <Dropdown
            id="test-dropdown"
            anchorType="button"
            label="Menu"
            options={[option]}
            onSelect={onSelect}
          />
        )

        await user.click(screen.getByText('Menu'))
        pressKey('ArrowDown')
        await user.keyboard('{Enter}')

        await waitFor(() => {
          expect(onSelect).toHaveBeenCalledTimes(1)
        })
        expect(onSelect).toHaveBeenCalledWith(option)
        expect(linkOnClick).toHaveBeenCalledTimes(1)
        expect(clickEvents.length).toBeGreaterThan(0)
        expect(clickEvents[clickEvents.length - 1].defaultPrevented).toBe(false)
      } finally {
        document.removeEventListener('click', captureClick)
      }
    })

    it('keeps native link activation and modifier keys on Enter', async () => {
      const onSelect = vi.fn()
      const keyDownEvents: KeyboardEvent[] = []
      const clickEvents: MouseEvent[] = []
      const captureKeyDown = (event: KeyboardEvent) => {
        keyDownEvents.push(event)
      }
      const captureClick = (event: Event) => {
        clickEvents.push(event as MouseEvent)
      }
      document.addEventListener('keydown', captureKeyDown)
      document.addEventListener('click', captureClick)

      try {
        render(
          <Dropdown
            id="test-dropdown"
            anchorType="button"
            label="Menu"
            options={[{ label: 'Modifier Link', url: '/modifier-link' }]}
            onSelect={onSelect}
          />
        )

        await user.click(screen.getByText('Menu'))
        pressKey('ArrowDown')
        clickEvents.length = 0

        await user.keyboard('{Control>}{Enter}{/Control}')

        const enterKeyDown = keyDownEvents.find(
          (event) => event.key === 'Enter'
        )
        expect(enterKeyDown).toBeDefined()
        expect(enterKeyDown?.ctrlKey).toBe(true)
        expect(enterKeyDown?.defaultPrevented).toBe(false)
        expect(clickEvents.filter((event) => !event.ctrlKey)).toHaveLength(0)
      } finally {
        document.removeEventListener('keydown', captureKeyDown)
        document.removeEventListener('click', captureClick)
      }
    })

    it('lets a consumer link key handler cancel native link activation', async () => {
      const onSelect = vi.fn()
      const linkOnKeyDown = vi.fn((event: ReactKeyboardEvent) => {
        event.preventDefault()
      })

      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[
            {
              label: 'Cancelled Link',
              url: '/cancelled-link',
              linkProps: { onKeyDown: linkOnKeyDown },
            },
          ]}
          onSelect={onSelect}
        />
      )

      await user.click(screen.getByText('Menu'))
      pressKey('ArrowDown')
      await user.keyboard('{Enter}')

      expect(linkOnKeyDown).toHaveBeenCalledTimes(1)
      expect(onSelect).not.toHaveBeenCalled()
    })

    it('calls the consumer link onClick handler once when a link option is clicked', async () => {
      const onSelect = vi.fn()
      const linkOnClick = vi.fn()

      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[
            {
              label: 'Clicked Link',
              url: '/clicked-link',
              linkProps: { onClick: linkOnClick },
            },
          ]}
          onSelect={onSelect}
        />
      )

      await user.click(screen.getByText('Menu'))
      await user.click(screen.getByText('Clicked Link'))

      expect(linkOnClick).toHaveBeenCalledTimes(1)
      expect(onSelect).toHaveBeenCalledTimes(1)
    })

    it('calls the consumer popover onKeyDown handler and keeps option navigation', async () => {
      const onKeyDown = vi.fn()

      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[{ label: 'First' }, { label: 'Second' }]}
          popoverProps={{ onKeyDown }}
        />
      )

      await user.click(screen.getByText('Menu'))
      pressKey('ArrowDown')

      expect(onKeyDown).toHaveBeenCalledTimes(1)
      expect(screen.getByText('First').closest('div')).toHaveFocus()
    })

    it('skips option navigation when the consumer prevents the key event', async () => {
      const onKeyDown = vi.fn((event: ReactKeyboardEvent<HTMLDivElement>) => {
        event.preventDefault()
      })

      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[{ label: 'First' }, { label: 'Second' }]}
          popoverProps={{ onKeyDown }}
        />
      )

      await user.click(screen.getByText('Menu'))
      pressKey('ArrowDown')

      expect(onKeyDown).toHaveBeenCalledTimes(1)
      expect(screen.getByText('First').closest('div')).not.toHaveFocus()
    })

    it('focuses the last enabled option when ArrowUp is pressed on an open dropdown', async () => {
      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[
            { label: 'First' },
            { label: 'Second' },
            { label: 'Disabled', isDisabled: true },
          ]}
        />
      )

      await user.click(screen.getByText('Menu'))
      pressKey('ArrowUp')

      expect(screen.getByText('Second').closest('div')).toHaveFocus()
    })

    it('wraps to the last option on ArrowUp and steps back between options', async () => {
      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[{ label: 'First' }, { label: 'Second' }]}
        />
      )

      await user.click(screen.getByText('Menu'))
      pressKey('ArrowDown')

      expect(screen.getByText('First').closest('div')).toHaveFocus()

      pressKey('ArrowUp')
      expect(screen.getByText('Second').closest('div')).toHaveFocus()

      pressKey('ArrowDown')
      expect(screen.getByText('First').closest('div')).toHaveFocus()

      pressKey('ArrowDown')
      expect(screen.getByText('Second').closest('div')).toHaveFocus()

      pressKey('ArrowUp')
      expect(screen.getByText('First').closest('div')).toHaveFocus()
    })

    it('does not move focus when there are no options', async () => {
      const onSelect = vi.fn()

      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[]}
          onSelect={onSelect}
        />
      )

      await user.click(screen.getByText('Menu'))
      pressKey('ArrowDown')
      pressKey('ArrowUp')

      expect(screen.queryAllByRole('menuitem')).toHaveLength(0)
      expect(onSelect).not.toHaveBeenCalled()
    })

    it('does not focus disabled options when every option is disabled', async () => {
      const onSelect = vi.fn()

      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[{ label: 'Disabled', isDisabled: true }]}
          onSelect={onSelect}
        />
      )

      await user.click(screen.getByText('Menu'))
      pressKey('ArrowDown')
      pressKey('ArrowUp')

      expect(screen.getByText('Disabled').closest('div')).not.toHaveFocus()
      expect(onSelect).not.toHaveBeenCalled()
    })
  })

  describe('option styling', () => {
    it('handles active state with default colors', async () => {
      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[
            {
              label: 'Active Option',
              isActive: true,
            },
          ]}
        />
      )

      await user.click(screen.getByText('Menu'))

      const option = screen.getByText('Active Option')
      expect(option).toHaveStyle({ color: getColor('blue.800') })
      expect(option.closest('div')).toHaveStyle({
        backgroundColor: '',
      })
    })

    it('handles active state and custom colors', async () => {
      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[
            {
              label: 'Active Option',
              isActive: true,
              activeBackgroundColor: 'blue.100',
              color: 'blue.800',
            },
          ]}
        />
      )

      await user.click(screen.getByText('Menu'))

      const option = screen.getByText('Active Option')
      expect(option).toHaveStyle({ color: getColor('blue.800') })
      expect(option.closest('div')).toHaveStyle({
        backgroundColor: getColor('blue.100'),
      })
    })

    it('handles broken sequence styling', async () => {
      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[
            { label: 'Option 1' },
            { label: 'Option 2', brokenSequence: true },
          ]}
        />
      )

      await user.click(screen.getByText('Menu'))

      const option = screen.getByText('Option 2').closest('div')
      expect(option).toHaveStyle({
        borderTop: `1px solid ${getColor('slate.300')}`,
      })
    })

    it('renders link option correctly', async () => {
      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[
            {
              label: 'Go to Link',
              url: '/test',
              linkProps: { target: '_blank', hideExternalUrlIcon: true },
            },
          ]}
        />
      )

      await user.click(screen.getByText('Menu'))
      const link = screen.getByText('Go to Link').closest('a')
      expect(link).toHaveAttribute('href', '/test')
      expect(link).toHaveAttribute('target', '_blank')
      expect(screen.queryByLabelText('openInNewWindow')).not.toBeInTheDocument()
    })

    it('allows navigation and still calls onSelect when option with url is clicked', async () => {
      const onSelect = vi.fn()
      const events: Event[] = []
      const captureClick = (event: Event) => {
        events.push(event)
      }
      document.addEventListener('click', captureClick)

      try {
        render(
          <Dropdown
            id="test-dropdown"
            anchorType="button"
            label="Menu"
            options={[
              {
                label: 'Go to Link',
                url: '/test',
                linkProps: { hideExternalUrlIcon: true },
              },
            ]}
            onSelect={onSelect}
          />
        )

        await user.click(screen.getByText('Menu'))
        const eventsBeforeOptionClick = events.length
        await user.click(screen.getByText('Go to Link'))

        expect(onSelect).toHaveBeenCalled()
        const optionClickEvents = events.slice(eventsBeforeOptionClick)
        expect(optionClickEvents.length).toBeGreaterThan(0)
        expect(optionClickEvents[0].defaultPrevented).toBe(false)
      } finally {
        document.removeEventListener('click', captureClick)
      }
    })

    it('blocks navigation when option with url is disabled', async () => {
      const onSelect = vi.fn()
      const events: Event[] = []
      const captureClick = (event: Event) => {
        events.push(event)
      }
      document.addEventListener('click', captureClick)

      try {
        render(
          <Dropdown
            id="test-dropdown"
            anchorType="button"
            label="Menu"
            options={[
              {
                label: 'Go to Link',
                url: '/test',
                isDisabled: true,
                linkProps: { hideExternalUrlIcon: true },
              },
            ]}
            onSelect={onSelect}
          />
        )

        await user.click(screen.getByText('Menu'))
        const eventsBeforeOptionClick = events.length
        await user.click(screen.getByText('Go to Link'))

        expect(onSelect).not.toHaveBeenCalled()
        expect(events.length).toBe(eventsBeforeOptionClick)
      } finally {
        document.removeEventListener('click', captureClick)
      }
    })

    it('renders external URL icon inside the option row so hover covers it', async () => {
      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[
            {
              label: 'Go to External',
              url: 'https://example.com',
            },
          ]}
        />
      )

      await user.click(screen.getByText('Menu'))

      const externalIcon = screen.getByLabelText('openInNewWindow')
      expect(externalIcon).toBeInTheDocument()

      const optionRow = screen.getByText('Go to External').closest('#option_0')
      expect(optionRow).not.toBeNull()
      expect(optionRow).toContainElement(externalIcon)
    })
  })

  describe('renders correctly', () => {
    describe('with button anchor', () => {
      it('renders correctly', () => {
        const icon = 'add'
        const iconSize = 12

        render(
          <Dropdown
            id="test-dropdown"
            anchorType="button"
            label="Menu"
            hideLabel
            options={[]}
            buttonProps={{
              icon,
              iconSize,
            }}
          />
        )

        expect(screen.getByTestId('dropdown-button')).not.toHaveTextContent(
          'Menu'
        )
        expect(screen.getByLabelText(icon)).toBeInTheDocument()
        expect(screen.getByLabelText(icon)).toHaveAttribute(
          'height',
          iconSize.toString()
        )
        expect(screen.getByLabelText(icon)).toHaveAttribute(
          'width',
          iconSize.toString()
        )
      })

      it('renders with buttonProps', () => {
        const defaultLabel = 'Open Popover'

        render(
          <Dropdown
            id="test-dropdown"
            anchorType="button"
            hideDropdownIcon
            options={[]}
            buttonProps={{
              backgroundColor: getColor('blue.100'),
            }}
          />
        )

        expect(screen.getByText(defaultLabel)).toBeInTheDocument()
        expect(screen.getByTestId('dropdown-button')).toHaveStyle({
          backgroundColor: getColor('blue.100'),
        })
        expect(
          screen.queryByTestId('dropdown-button')?.closest('svg')
        ).not.toBeInTheDocument()
      })
    })

    it('with content anchor', () => {
      render(
        <Dropdown
          id="test-dropdown"
          anchorType="content"
          content={<div>Custom Trigger</div>}
          options={[]}
        />
      )

      expect(screen.getByText('Custom Trigger')).toBeInTheDocument()
    })

    it('with tooltip on button', async () => {
      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[]}
          tooltip="Helpful tooltip"
        />
      )

      await userEvent.hover(screen.getByText('Menu'))

      await waitFor(() => {
        expect(screen.getByText('Helpful tooltip')).toBeInTheDocument()
      })
    })
  })

  describe('tooltips', () => {
    it('shows tooltip on text overflow', async () => {
      const longText =
        'This is a very long option text that should trigger ellipsis'

      render(
        <Dropdown
          id="test-dropdown"
          anchorType="button"
          label="Menu"
          options={[{ label: longText }]}
        />
      )

      await user.click(screen.getByText('Menu'))

      const option = screen.getByText(longText)
      expect(option).toHaveStyle({
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      })

      await userEvent.hover(option)

      await waitFor(() => {
        expect(screen.getByText(longText)).toBeInTheDocument()
      })
    })
  })
})

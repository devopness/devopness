// Copy action for action step logs.
//
// @melloware/react-logviewer 6.6.0 is the latest release (checked 2026-11-25)
// and has no copy action, so there is no library prop or button to reuse.
// This component supplies that missing action. It renders into the viewer's
// own SearchBar so the control sits with the existing search and filter icons
// and looks native to the log viewer.
import { createPortal } from 'react-dom'
import { useNotifications } from 'src/hooks/notification'
import { isDefined } from 'src/utils/type-guards'

import { StyledCopyLogButton } from '../styled'

interface CopyLogButtonProps {
  searchBar: HTMLElement | null
  text?: string
  logText: string
}

function CopyLogButton({ searchBar, text, logText }: CopyLogButtonProps) {
  const { notifyError, notifySuccess } = useNotifications()

  if (!searchBar) return null

  const handleCopyLog = async () => {
    // LazyLog keeps `filteredLines` in its own state, so there is no API to
    // read the lines the filter shows. Mirror its substring search from the
    // search input and the filter button's `active` class. This can drift if
    // the library changes those class names or its search rules.
    const keywords = searchBar
      .querySelector<HTMLInputElement>('.react-lazylog-searchbar-input')
      ?.value.trim()
    const isFilterActive = Boolean(
      searchBar
        .querySelector('.react-lazylog-searchbar-filter')
        ?.classList.contains('active')
    )
    const textToCopy =
      isFilterActive && keywords
        ? logText
            .split('\n')
            .filter((line) =>
              line.toLowerCase().includes(keywords.toLowerCase())
            )
            .join('\n')
        : logText

    try {
      await navigator.clipboard.writeText(textToCopy)
      notifySuccess('Log copied to clipboard')
    } catch {
      notifyError('Failed to copy log to clipboard')
    }
  }

  return createPortal(
    <StyledCopyLogButton
      type="button"
      title="Copy this log"
      aria-label="Copy this log"
      className="react-lazylog-searchbar-copy"
      disabled={!isDefined(text)}
      onClick={handleCopyLog}
    >
      <svg
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="7"
          y="3"
          width="14"
          height="14"
          rx="1"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        <rect
          x="3"
          y="7"
          width="14"
          height="14"
          rx="1"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
      </svg>
    </StyledCopyLogButton>,
    searchBar
  )
}

export { CopyLogButton }

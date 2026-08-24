// Shared billing text helpers live here so the page can reuse the same
// truncation and link styling without re-encoding layout decisions in each
// billing view.
import { Tooltip } from '@devopness/ui-react'
import { Link } from '@tanstack/react-router'
import { getFont } from 'src/helpers/theme'
import styled from 'styled-components'

const UsageText = styled.span<{
  $maxWidth?: string
}>`
  display: inline-block;
  max-width: ${({ $maxWidth }) => $maxWidth ?? '30ch'};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  vertical-align: bottom;
  font-weight: 500;
`

const UsageLinkText = styled(Link)<{
  $maxWidth?: string
}>`
  display: inline-block;
  max-width: ${({ $maxWidth }) => $maxWidth ?? '30ch'};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  vertical-align: bottom;
  font-family: ${getFont('roboto')};
  color: #0000ee;
  text-decoration: underline;
  cursor: pointer;

  &:visited {
    color: #551a8b;
  }

  &:hover {
    color: #0000ee;
    text-decoration: underline;
  }
`

function TruncatedUsageLinkText({
  text,
  to,
  maxWidth = '30ch',
}: {
  text: string
  to: string
  maxWidth?: string
}) {
  return (
    <Tooltip
      title={text}
      enableOnlyWithEllipsisPoints
    >
      <UsageLinkText
        $maxWidth={maxWidth}
        to={to}
        title={text}
        aria-label={text}
      >
        {text}
      </UsageLinkText>
    </Tooltip>
  )
}

export { TruncatedUsageLinkText, UsageLinkText, UsageText }

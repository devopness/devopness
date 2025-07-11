import type { DropdownOption } from '@devopness/ui-react'
import { getColor } from '@devopness/ui-react'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import Tooltip from '@mui/material/Tooltip'

import {
  Text,
  ContentBadge,
  StyledAccordion,
  StyledAccordionSummary,
  StyledAccordionDetails,
} from './styled'
import Link from 'src/components/Link'

interface AccordionExpandProps {
  label: string
  tooltip?: string
  disabled?: boolean
  items: DropdownOption[]
}

export default function AccordionExpand({
  label,
  tooltip,
  disabled = false,
  items,
}: AccordionExpandProps) {
  const summary = (
    <StyledAccordionSummary
      expandIcon={<ExpandMoreIcon />}
      aria-controls="panel2-content"
      id="panel2-header"
    >
      <span
        style={{
          color: getColor('blue.800'),
          fontFamily: 'Roboto',
          padding: '4px 4px',
          fontSize: '13px',
        }}
      >
        {label.toUpperCase()}
      </span>
    </StyledAccordionSummary>
  )

  return (
    <div
      style={{
        width: '100%',
      }}
    >
      <StyledAccordion disabled={disabled}>
        {tooltip ? <Tooltip title={tooltip}>{summary}</Tooltip> : summary}
        <StyledAccordionDetails>
          {items.map((option, index) => {
            const content = (
              <div
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  opacity: option.isDisabled ? 0.5 : 1,
                  cursor: option.isDisabled ? 'not-allowed' : 'pointer',
                }}
                onClick={(e) => {
                  if (option.isDisabled) return
                  if (option.onClick) {
                    e.preventDefault()
                    e.stopPropagation()
                    option.onClick()
                  }
                }}
              >
                {option.badge && (
                  <ContentBadge bgColor={option.color}>
                    {option.label?.[0]}
                  </ContentBadge>
                )}
                {option.label && (
                  <Tooltip title={option.label}>
                    <Text
                      style={{
                        fontSize: '13px',
                        fontWeight: '400',
                      }}
                      color={option.color}
                    >
                      {option.label.toUpperCase()}
                    </Text>
                  </Tooltip>
                )}
              </div>
            )

            return option.url ? (
              <Link
                key={`link-${index}`}
                to={option.url}
                style={{
                  display: 'block',
                }}
                hideUnderline
              >
                {content}
              </Link>
            ) : (
              content
            )
          })}
        </StyledAccordionDetails>
      </StyledAccordion>
    </div>
  )
}

import type { DropdownOption } from '@devopness/ui-react'
import { getColor } from '@devopness/ui-react'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import Tooltip from '@mui/material/Tooltip'

import {
  Text,
  StyledAccordion,
  StyledAccordionSummary,
  StyledAccordionDetails,
} from './styled'
import NavigationLink from 'src/components/NavigationLink'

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
        {label}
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
                {option.label && (
                  <Tooltip title={option.label}>
                    <Text
                      style={{
                        fontSize: '13px',
                        fontWeight: '400',
                      }}
                      color={option.color}
                    >
                      {option.label}
                    </Text>
                  </Tooltip>
                )}
              </div>
            )

            return option.url ? (
              <NavigationLink
                key={`link-${index}`}
                to={option.url}
                style={{
                  display: 'block',
                }}
                hideUnderline
              >
                {content}
              </NavigationLink>
            ) : (
              content
            )
          })}
        </StyledAccordionDetails>
      </StyledAccordion>
    </div>
  )
}

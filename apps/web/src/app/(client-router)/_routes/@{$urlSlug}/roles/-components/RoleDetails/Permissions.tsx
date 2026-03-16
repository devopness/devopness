import { useState } from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import { getFont, Tooltip } from '@devopness/ui-react'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import UnfoldLessIcon from '@mui/icons-material/UnfoldLess'
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore'
import Accordion from '@mui/material/Accordion'
import AccordionDetails from '@mui/material/AccordionDetails'
import AccordionSummary from '@mui/material/AccordionSummary'
import Chip from '@mui/material/Chip'
import Typography from '@mui/material/Typography'
import { parsePermissionKey } from 'src/helpers/permissions'
import { getColor } from 'src/helpers/theme'
import styled from 'styled-components'

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-top: 16px;
`

const ControlBar = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 0 32px 16px;

  @media (max-width: 768px) {
    padding: 0 16px 16px;
  }
`

const ExpandCollapseButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: 1px solid ${getColor('purple.400')};
  color: ${getColor('blue.800')};
  font-size: 14px;
  font-weight: 500;
  font-family: ${getFont('roboto')};
  cursor: pointer;
  padding: 6px 12px;
  border-radius: 8px;
  transition: all 0.2s;

  &:hover:not(:disabled) {
    background-color: ${getColor('indigo.50')};
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  svg {
    font-size: 18px;
  }
`

const PermissionsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  padding: 0 32px 42px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding: 0 16px 42px;
  }
`

const PermissionChipsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`

const AccordionWrapper = styled.div`
  width: 100%;
`

const StyledAccordion = styled(Accordion)`
  border: 1px solid ${getColor('purple.400')};
  border-radius: 20px;
  overflow: hidden;
  background-color: ${getColor('indigo.100')};

  &.MuiAccordion-root {
    border-radius: 20px;
    box-shadow: none;

    &:before {
      display: none;
    }

    &.Mui-expanded {
      margin: 0;
      border-radius: 20px;
    }

    &:first-of-type {
      border-radius: 20px;
    }

    &:last-of-type {
      border-radius: 20px;
    }
  }
`

const EmptyState = styled.div`
  grid-column: 1 / -1;
  text-align: center;
  padding: 60px 32px;
  color: ${getColor('slate.400')};

  h3 {
    font-size: 18px;
    font-weight: 500;
    margin-bottom: 8px;
    color: ${getColor('slate.600')};
  }

  p {
    font-size: 14px;
    margin: 0;
  }
`

interface RoleDetailsPermissionsProps {
  role: SdkModels.Role
  staticPermissions: SdkModels.PermissionRelation[]
}

function RoleDetailsPermissions({
  role,
  staticPermissions,
}: RoleDetailsPermissionsProps) {
  const [
    expandedAccordions,
    setExpandedAccordions,
  ] = useState<Record<string, boolean>>({})

  const handleAccordionChange =
    (resourceType: string) =>
    (_event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpandedAccordions((prev) => ({
        ...prev,
        [resourceType]: isExpanded,
      }))
    }

  const handleExpandAll = () => {
    const allExpandedState = staticPermissions.reduce(
      (acc, { resource_type }) => ({
        ...acc,
        [resource_type]: true,
      }),
      {}
    )
    setExpandedAccordions(allExpandedState)
  }

  const handleCollapseAll = () => {
    setExpandedAccordions({})
  }

  const expandedCount = Object.values(expandedAccordions).filter(
    (expanded) => expanded
  ).length
  const totalCount = staticPermissions.length
  const allExpanded = expandedCount === totalCount && totalCount > 0
  const allCollapsed = expandedCount === 0

  // Group role permissions by resource type
  const rolePermissionsByResourceType = role.permissions.reduce(
    (acc, permissionKey) => {
      try {
        const { resourceType, operation } = parsePermissionKey(permissionKey)

        if (!acc[resourceType]) {
          acc[resourceType] = []
        }

        acc[resourceType].push(operation)
      } catch {
        // Skip invalid permission keys silently
      }
      return acc
    },
    {} as Record<string, string[]>
  )

  const hasAnyPermissions = role.permissions.length > 0

  if (!hasAnyPermissions) {
    return (
      <PermissionsContainer>
        <EmptyState>
          <h3>No permissions granted</h3>
          <p>This role currently has no permissions assigned</p>
        </EmptyState>
      </PermissionsContainer>
    )
  }

  return (
    <Container>
      <ControlBar>
        <ExpandCollapseButton
          onClick={handleExpandAll}
          disabled={allExpanded}
        >
          <UnfoldMoreIcon />
          Expand All
        </ExpandCollapseButton>
        <ExpandCollapseButton
          onClick={handleCollapseAll}
          disabled={allCollapsed}
        >
          <UnfoldLessIcon />
          Collapse All
        </ExpandCollapseButton>
      </ControlBar>
      <PermissionsContainer>
        {staticPermissions
          .sort((a, b) => a.human_readable.localeCompare(b.human_readable))
          .map((permissionRelation) => {
            const {
              resource_type,
              human_readable,
              permissions: availablePermissions,
            } = permissionRelation

            const grantedOperations =
              rolePermissionsByResourceType[resource_type] || []
            const grantedCount = grantedOperations.length
            const totalCount = availablePermissions.length

            return (
              <AccordionWrapper key={resource_type}>
                <StyledAccordion
                  disableGutters
                  expanded={expandedAccordions[resource_type] || false}
                  onChange={handleAccordionChange(resource_type)}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    sx={{
                      minHeight: '48px',
                      padding: '0 16px',
                      cursor: 'pointer',
                      transition: 'background-color 0.2s',
                      '&:hover': {
                        backgroundColor: getColor('indigo.50'),
                      },
                      '& .MuiAccordionSummary-content': {
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        margin: '12px 0',
                      },
                      '&.Mui-expanded': {
                        minHeight: '48px',
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        flexGrow: 1,
                        fontSize: '14px',
                        fontWeight: 500,
                        fontFamily: getFont('roboto'),
                        color: getColor('blue.800'),
                      }}
                    >
                      {human_readable}
                    </Typography>
                    <Chip
                      label={`${grantedCount}/${totalCount}`}
                      size="small"
                      sx={{
                        backgroundColor: getColor('indigo.100'),
                        color: getColor('blue.800'),
                        fontWeight: 'bold',
                        marginRight: '4px',
                        minWidth: '52px',
                      }}
                    />
                  </AccordionSummary>
                  <AccordionDetails
                    sx={{
                      padding: '16px',
                      borderTop: `1px solid ${getColor('purple.400')}`,
                    }}
                  >
                    <PermissionChipsContainer>
                      {availablePermissions.map((permission) => {
                        const isGranted = grantedOperations.includes(
                          permission.name
                        )
                        const permissionWithHint =
                          permission as typeof permission & {
                            hint?: string
                          }
                        const tooltipText =
                          permissionWithHint.hint ??
                          `Permission to ${permission.human_readable.toLowerCase()}`

                        return (
                          <Tooltip
                            key={permission.name}
                            title={tooltipText}
                          >
                            <Chip
                              label={permission.human_readable}
                              size="small"
                              sx={{
                                backgroundColor: isGranted
                                  ? getColor('green.100')
                                  : getColor('stone.50'),
                                color: isGranted
                                  ? getColor('green.800')
                                  : getColor('slate.600'),
                                border: isGranted
                                  ? `1px solid ${getColor('green.300')}`
                                  : `1px solid ${getColor('slate.300')}`,
                                fontFamily: getFont('roboto'),
                                fontWeight: isGranted ? 500 : 400,
                                borderRadius: '20px',
                                fontSize: '13px',
                                height: '28px',
                                '& .MuiChip-label': {
                                  padding: '4px 12px',
                                },
                              }}
                            />
                          </Tooltip>
                        )
                      })}
                    </PermissionChipsContainer>
                  </AccordionDetails>
                </StyledAccordion>
              </AccordionWrapper>
            )
          })}
      </PermissionsContainer>
    </Container>
  )
}

export { RoleDetailsPermissions }

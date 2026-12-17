import { useEffect, useState } from 'react'
import { PermissionCheckboxChip, FormText } from '@devopness/ui-react'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import UnfoldLessIcon from '@mui/icons-material/UnfoldLess'
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore'
import Skeleton from '@mui/material/Skeleton'
import isEmpty from 'lodash/isEmpty'
import { useFormContext } from 'react-hook-form'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import {
  clearNestedPermissionError,
  extractNestedPermissionError,
} from 'src/helpers/form-errors'
import {
  buildPermissionKey,
  getMissingRequiredPermissions,
} from 'src/helpers/permissions'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'
import type { useStaticPermissions } from 'src/services/hooks/static'
import { isDefined } from 'src/utils/typeGuards'

import {
  AccordionWrapper,
  AutomaticPermissionNote,
  Container,
  ControlBar,
  CounterChip,
  ErrorMessageContainer,
  ExpandCollapseButton,
  PermissionChipsContainer,
  PermissionsContainer,
  ResourceTitle,
  StyledAccordion,
  StyledAccordionDetails,
  StyledAccordionSummary,
} from './PermissionsStep.styled'

type PermissionRelation = ReturnType<
  typeof useStaticPermissions
>['data'][number]

type PermissionsStepFormData = {
  permissions: {
    [resource_type in string]: Required<
      Pick<PermissionRelation, 'resource_type' | 'human_readable'>
    > & {
      operations: Required<
        Pick<
          ReturnType<
            typeof useStaticPermissions
          >['data'][number]['permissions'][number],
          'name' | 'human_readable'
        >
      >[]
    }
  }
}

type PermissionsStepProps = {
  isEditRoute: boolean
  permissions: ReturnType<typeof useStaticPermissions>['data']
}

function PermissionsStep({
  isEditRoute,
  permissions: staticPermissions,
}: PermissionsStepProps) {
  const { formState, setValue, register, clearErrors } =
    useFormContext<PermissionsStepFormData>()

  const { permissions: selectedPermissions } =
    useFormValues<PermissionsStepFormData>()

  const [notice, setNotice] = useState<{
    resourceType: string
    message: string
  }>()

  const [expandedAccordions, setExpandedAccordions] = useState<
    Record<string, boolean>
  >({})

  const handleAccordionChange =
    (resourceType: string) =>
    (_event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpandedAccordions((prev) => ({
        ...prev,
        [resourceType]: isExpanded,
      }))
    }

  const allExpandedState = staticPermissions.reduce(
    (acc, { resource_type }) => ({ ...acc, [resource_type]: true }),
    {} as Record<string, boolean>
  )

  const expandedCount = Object.values(expandedAccordions).filter(
    (expanded) => expanded
  ).length
  const totalCount = staticPermissions.length
  const allExpanded = expandedCount === totalCount && totalCount > 0

  const handleToggleExpandAll = () => {
    if (allExpanded) {
      setExpandedAccordions({})
    } else {
      setExpandedAccordions(allExpandedState)
    }
  }

  useEffect(() => {
    register('permissions', {
      validate: (value) => {
        if (!isEmpty(value)) {
          return true
        }
        return `Select at least one permission for the ${label.role}`
      },
    })
  }, [register])

  const handlePermissionChange = (
    isChecked: boolean,
    resourceType: string,
    humanReadable: string,
    operationName: string,
    operationHumanReadable: string
  ) => {
    const nextPermissions: PermissionsStepFormData['permissions'] = {
      ...selectedPermissions,
    }

    if (isChecked) {
      const required = getMissingRequiredPermissions(
        buildPermissionKey(resourceType, operationName),
        nextPermissions,
        staticPermissions
      )
      const selected = {
        resourceType,
        resourceName: humanReadable,
        operation: {
          name: operationName,
          human_readable: operationHumanReadable,
        },
      }

      for (const { resourceType: type, resourceName, operation } of [
        selected,
        ...required,
      ]) {
        const operations = nextPermissions[type]?.operations ?? []
        nextPermissions[type] = {
          resource_type: type,
          human_readable: resourceName,
          operations: [...operations, operation],
        }
        clearNestedPermissionError(clearErrors, type)
      }

      const added = required.map(
        ({ resourceType: type, resourceName, operation }) =>
          type === resourceType
            ? operation.human_readable
            : `${operation.human_readable} (${resourceName})`
      )
      setNotice(
        added.length
          ? {
              resourceType,
              message: `Automatically added ${new Intl.ListFormat('en').format(added)} as required by ${operationHumanReadable}.`,
            }
          : undefined
      )
    } else {
      const resource = nextPermissions[resourceType]
      const operations = resource.operations.filter(
        ({ name }) => name !== operationName
      )
      if (operations.length) {
        nextPermissions[resourceType] = { ...resource, operations }
      } else {
        delete nextPermissions[resourceType]
      }
      clearNestedPermissionError(clearErrors, resourceType)
      setNotice(undefined)
    }

    setValue('permissions', nextPermissions, { shouldValidate: true })
  }

  const resourceTypeToPermissionOptionsList = staticPermissions.reduce(
    (operationMapper, { resource_type, permissions, human_readable }) => ({
      ...operationMapper,
      [resource_type]: {
        resource_type,
        human_readable,
        options: permissions.map(({ name, human_readable, hint }) => ({
          label: human_readable,
          value: name,
          // Casting 'hint' as string | undefined because the SDK's listStaticPermissions response type
          // may not include the 'hint' property. This is necessary to provide descriptive tooltips in the UI.
          // TODO: Remove this cast after updating the @devopness/sdk-js package with the latest permission types.
          hint: hint as string | undefined,
        })),
      },
    }),
    {} as Record<
      string,
      {
        resource_type: string
        human_readable: string
        options: { label: string; value: string; hint?: string }[]
      }
    >
  )

  const tableData =
    (
      Object.keys(
        resourceTypeToPermissionOptionsList ?? {}
      ).toSorted() as PermissionRelation['resource_type'][]
    )
      .map((resourceType) => resourceTypeToPermissionOptionsList[resourceType])
      .filter(isDefined) ?? []

  const isLoadingData = isEditRoute && !isDefined(selectedPermissions)

  return (
    <Container>
      <FormText
        title={`Access permissions for ${label.team} ${label.members} of this ${label.role}`}
        subTitle="Select which operations will be allowed on each resource type. Combine permissions to create the exact access level you need."
      />

      <ControlBar>
        <ExpandCollapseButton
          type="button"
          onClick={handleToggleExpandAll}
          disabled={isLoadingData}
        >
          {allExpanded ? (
            <>
              <UnfoldLessIcon /> Collapse All
            </>
          ) : (
            <>
              <UnfoldMoreIcon /> Expand All
            </>
          )}
        </ExpandCollapseButton>
      </ControlBar>

      <PermissionsContainer>
        {isLoadingData
          ? Array.from({ length: 12 }).map((_, index) => (
              <AccordionWrapper key={index}>
                <Skeleton
                  variant="rounded"
                  height={50}
                  sx={{ borderRadius: '20px', bgcolor: getColor('indigo.50') }}
                />
              </AccordionWrapper>
            ))
          : tableData.map((resourceGroup) => {
              const { resource_type, human_readable, options } = resourceGroup

              const grantedOperations =
                selectedPermissions?.[resource_type]?.operations || []
              const grantedCount = grantedOperations.length
              const groupTotalCount = options.length

              const permissionError = extractNestedPermissionError(
                formState.errors,
                resource_type
              )

              const errorMessages =
                permissionError?.message?.split('\n').filter(Boolean) || []

              return (
                <AccordionWrapper
                  key={resource_type}
                  data-testid={`accordion-${resource_type}`}
                  data-has-error={errorMessages.length > 0 ? 'true' : undefined}
                >
                  <StyledAccordion
                    disableGutters
                    expanded={expandedAccordions[resource_type] || false}
                    onChange={handleAccordionChange(resource_type)}
                    $hasError={errorMessages.length > 0}
                  >
                    <StyledAccordionSummary
                      expandIcon={<ExpandMoreIcon />}
                      data-testid={`accordion-summary-${resource_type}`}
                    >
                      <ResourceTitle>{human_readable}</ResourceTitle>
                      <CounterChip
                        label={`${grantedCount}/${groupTotalCount}`}
                        size="small"
                      />
                    </StyledAccordionSummary>

                    <StyledAccordionDetails
                      $hasError={errorMessages.length > 0}
                    >
                      <PermissionChipsContainer>
                        {options.map((option) => {
                          const isGranted = grantedOperations.some(
                            (op: any) => op.name === option.value
                          )

                          return (
                            <PermissionCheckboxChip
                              key={option.value}
                              label={option.label}
                              hint={
                                option.hint ??
                                `Permission to ${option.label.toLowerCase()}`
                              }
                              isChecked={isGranted}
                              hasError={errorMessages.length > 0}
                              onChange={(isChecked) => {
                                handlePermissionChange(
                                  isChecked,
                                  resource_type,
                                  human_readable,
                                  option.value,
                                  option.label
                                )
                              }}
                            />
                          )
                        })}
                      </PermissionChipsContainer>
                      {notice?.resourceType === resource_type && (
                        <AutomaticPermissionNote role="status">
                          {notice.message}
                        </AutomaticPermissionNote>
                      )}
                    </StyledAccordionDetails>
                    {errorMessages.length > 0 && (
                      <ErrorMessageContainer>
                        {errorMessages.map((msg, index) => (
                          <div key={index}>{msg}</div>
                        ))}
                      </ErrorMessageContainer>
                    )}
                  </StyledAccordion>
                </AccordionWrapper>
              )
            })}
      </PermissionsContainer>
    </Container>
  )
}

export { PermissionsStep }
export type { PermissionsStepFormData }

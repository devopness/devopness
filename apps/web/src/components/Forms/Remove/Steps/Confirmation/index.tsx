import React, { useState } from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import path from 'path'

import FlexContainer from 'src/components/Container/Flex'
import { Paragraph } from 'src/components/FormCheckbox/style'
import { Text, Label, Input } from 'src/components/Forms'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import MaterialCheckbox from 'src/components/MaterialCheckbox'
import { RowVariation } from 'src/components/Table/Loading'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import { getColor } from 'src/helpers/theme'
import { ResourceLinksTable } from 'src/pages/Resources/Summary/linksTable'
import type { UseResourceLinksByLinkTypeDataProps } from 'src/services/hooks/resourceLinksByLinkType'
import int from 'src/utils/int'

const resourceNameErrorMsg = 'The typed name must match the resource name'
const resourceNameInputKey = 'resourceName'
const confirmCheckboxInputKey = 'confirmCheckbox'

type ConfirmationStepProps = {
  cspName: string
  resource: {
    id: number | undefined
    name: string | undefined
    type: UseResourceLinksByLinkTypeDataProps['resourceType']
    humanReadableType: string
    baseUrl: string
  }
  isDeleteOperation: boolean
}
type LinkedResourceTable = {
  label: string
  operation: 'removed' | 'unlinked'
  shouldRenderWithEmptyData: boolean
}
export default function ConfirmationStep({
  resource,
  cspName,
  isDeleteOperation,
}: ConfirmationStepProps) {
  const { register, errors, control } = useFormContext()
  const [
    hasLinkedResources,
    setHasLinkedResources,
  ] = useState(false)

  const linkedResourceTables: LinkedResourceTable[] = [
    {
      label: 'THESE LINKED RESOURCES WILL ALSO BE REMOVED',
      operation: 'removed',
      shouldRenderWithEmptyData: false,
    },
    {
      label: 'THESE LINKED RESOURCES WILL ALSO BE UNLINKED',
      operation: 'unlinked',
      shouldRenderWithEmptyData: false,
    },
  ]
  const titlePrefix = isDeleteOperation ? 'Delete' : 'Remove'

  return (
    <>
      <Text
        title={`${titlePrefix} ${resource.humanReadableType}: ${resource.name}`}
        subTitle="It is important to remember that this action is definitive and there is no way to undo it."
      />
      {linkedResourceTables.map(
        ({ label, operation, shouldRenderWithEmptyData }) => (
          <ResourceLinksTable
            key={label}
            linkType="child"
            resourceType={resource.type}
            resourceId={int(resource.id)}
            label={label}
            onHasData={(hasData: boolean) => setHasLinkedResources(hasData)}
            loadingTableSkeleton={[
              {
                name: label,
                rowVariation: RowVariation.BAR_EFFECT,
              },
              { name: 'TYPE', rowVariation: RowVariation.BAR_EFFECT },
              {
                name: '',
                rowVariation: RowVariation.ONE_BUTTON_EFFECT,
                alignEnd: true,
              },
            ]}
            formatResourceUrl={({ resourceId, resourceType }) =>
              path.join(resource.baseUrl, `${resourceType}s`, `${resourceId}`)
            }
            pathname={path.join(
              resource.baseUrl,
              String(resource.type),
              String(resource.id),
              'linked-resources'
            )}
            operation={operation}
            shouldRenderWithEmptyData={shouldRenderWithEmptyData}
          />
        )
      )}
      <ConditionalComponent condition={isDeleteOperation || hasLinkedResources}>
        <FlexContainer
          direction="column"
          align="stretch"
          gap="20px"
        >
          <div>
            <Label
              value={
                <>
                  Type <strong>{resource.name}</strong> in the input below to
                  allow this removal
                </>
              }
            />
            <Input
              name={resourceNameInputKey}
              type="text"
              inputref={register({
                required: true,
                validate: (value) =>
                  value === resource.name || resourceNameErrorMsg,
              })}
              error={errors[resourceNameInputKey]}
              data-testid={resourceNameInputKey}
            />
            <ConditionalComponent condition={isDeleteOperation}>
              <FlexContainer align="center">
                <Controller
                  name={confirmCheckboxInputKey}
                  control={control}
                  rules={{ required: true }}
                  render={({ ref, ...field }) => (
                    <MaterialCheckbox
                      {...field}
                      innerRef={ref}
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                      error={errors[confirmCheckboxInputKey]}
                      controlled={false}
                    />
                  )}
                />
                <Paragraph color="black">
                  I acknowledge potential post-deletion financial implications
                  for this <strong>{cspName}</strong> server's account related
                  to disk volumes maintenance.
                </Paragraph>
              </FlexContainer>
            </ConditionalComponent>
          </div>

          <ReviewContentComponent
            content="This operation cannot be undone."
            prefix="DANGER:"
            icon="warningCloud"
            iconColor={getColor('tailwind.red.500')}
            backgroundColor={getColor('tailwind.red.300')}
          />
        </FlexContainer>
      </ConditionalComponent>
    </>
  )
}

export { resourceNameErrorMsg, resourceNameInputKey, confirmCheckboxInputKey }

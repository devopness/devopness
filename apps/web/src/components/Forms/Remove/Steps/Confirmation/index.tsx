import React, { useState } from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import FlexContainer from 'src/components/Container/Flex'
import { Paragraph } from 'src/components/FormCheckbox/style'
import { Text, Label, Input } from 'src/components/Forms'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import MaterialCheckbox from 'src/components/MaterialCheckbox'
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
      label: 'resources that will be deleted',
      operation: 'removed',
      shouldRenderWithEmptyData: false,
    },
    {
      label: 'resources that will be unlinked',
      operation: 'unlinked',
      shouldRenderWithEmptyData: false,
    },
  ]
  const titlePrefix = isDeleteOperation ? 'Delete' : 'Remove'

  return (
    <>
      <Text
        title={`${titlePrefix} ${resource.humanReadableType}: "${resource.name}"`}
        subTitle={`WARNING: Proceeding with this action will permanently delete this ${resource.humanReadableType} and can affect related resources. This action CANNOT BE UNDONE!`}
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
            basePath={resource.baseUrl}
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
                  Confirm deletion by typing the {resource.humanReadableType}{' '}
                  name below: <strong>{resource.name}</strong>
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

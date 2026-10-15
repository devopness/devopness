import type { UnpackNestedValue } from 'react-hook-form'
import { FormText, ReviewBox, Review, Table } from '@devopness/ui-react'
import {
  resourceTypeHumanReadable as label,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'

import type { FormData } from './index'

function ReviewStep() {
  const formValues = useFormValues<FormData>()

  return (
    <>
      <FormText
        title={`Review ${label.role} details`}
        subTitle={`Check your ${label.role} settings.`}
      />
      <ReviewBox type="default">
        <Review
          content={`Name: ${formValues.name}`}
          icon={resourceTypeToIcon['role']}
          iconBackgroundColor={getColor(resourceTypeToColor['role'])}
        />
        <Review
          content={`Description: ${formValues.description}`}
          icon="description"
          iconColor={getColor('slate.400')}
        />
      </ReviewBox>

      <Table
        columns={[
          {
            accessorKey: 'human_readable',
            header: 'Resource Type',
          },
          {
            accessorKey: 'operations',
            header: 'Permissions',
            cell: (data) => {
              const value = data.getValue() as
                | Array<{ human_readable: string }>
                | undefined

              return (
                value
                  ?.map(({ human_readable }) => human_readable)
                  .toSorted()
                  .join(', ') ?? ''
              )
            },
          },
        ]}
        data={
          (Object.keys(formValues.permissions ?? {})
            .toSorted()
            .map(
              (resourceType) => formValues.permissions?.[resourceType] ?? {}
            ) ?? []) as UnpackNestedValue<FormData['permissions']>[number][]
        }
        hoverColor={getColor('indigo.10')}
        alignEndLastColumn={false}
      />
    </>
  )
}

export { ReviewStep }

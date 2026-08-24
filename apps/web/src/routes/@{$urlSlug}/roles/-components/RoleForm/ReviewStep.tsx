import React from 'react'
import type { UnpackNestedValue } from 'react-hook-form'
import { FormText as Text } from '@devopness/ui-react'
import TableWrapper from 'src/common/TableWrapper'
import ReviewBoxComponent from 'src/components/Forms/ReviewBox'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import Table from 'src/components/Table'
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
      <Text
        title={`Review ${label.role} details`}
        subTitle={`Check your ${label.role} settings.`}
      />
      <ReviewBoxComponent type="default">
        <ReviewContentComponent
          content={`Name: ${formValues.name}`}
          icon={resourceTypeToIcon['role']}
          iconBackgroundColor={getColor(resourceTypeToColor['role'])}
        />
        <ReviewContentComponent
          content={`Description: ${formValues.description}`}
          icon="description"
          iconColor={getColor('slate.400')}
        />
      </ReviewBoxComponent>

      <TableWrapper>
        <Table
          columns={[
            {
              accessor: 'human_readable',
              Header: 'Resource Type',
            },
            {
              accessor: 'operations',
              Header: 'Permissions',
              Cell: ({ value }: { value?: any[] }) =>
                value
                  ?.map(
                    ({ human_readable }: { human_readable: any }) =>
                      human_readable
                  )
                  .toSorted()
                  .join(', ') ?? '',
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
      </TableWrapper>
    </>
  )
}

export { ReviewStep }

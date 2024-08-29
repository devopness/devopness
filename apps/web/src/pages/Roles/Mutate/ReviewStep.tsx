import React from 'react'

import type { FormData } from '.'
import TableWrapper from 'src/common/TableWrapper'
import { Text } from 'src/components/Forms'
import ReviewBoxComponent from 'src/components/Forms/ReviewBox'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import Table from 'src/components/Table'
import { EMPTY_CONTENT } from 'src/constants/content'
import {
  resourceTypeHumanReadable as label,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'

function ReviewStep() {
  const formValues = useFormValues<FormData>()

  const { name, description, ...allPermissions } = formValues

  const permissionsData = Object.entries(allPermissions).map(
    ([
      ,
      { resource_type_human_readable, permissions },
    ]) => {
      const operations = permissions.map(
        ({ operation_human_readable }) => operation_human_readable
      )
      return {
        resource_type_human_readable,
        operations: operations.length ? operations : undefined,
      }
    }
  )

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
          iconColor={getColor('tailwind.slate.400')}
        />
      </ReviewBoxComponent>

      <TableWrapper>
        <Table
          columns={[
            {
              accessor: 'resource_type_human_readable',
              Header: 'Resource Type',
            },
            {
              accessor: 'operations',
              Header: 'Permissions',
              Cell: ({ value }: { value?: any[] }) =>
                value?.toSorted().join(', ') ?? EMPTY_CONTENT,
            },
          ]}
          data={permissionsData}
          hoverColor={getColor('background')}
          alignEndLastColumn={false}
        />
      </TableWrapper>
    </>
  )
}

export { ReviewStep }

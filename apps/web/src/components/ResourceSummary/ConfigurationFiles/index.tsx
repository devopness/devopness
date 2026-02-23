import React from 'react'
import { VariablesSummaryTable } from 'src/components/ResourceSummary/Variables'

function FilesSummaryTable(
  props: Omit<
    React.ComponentPropsWithoutRef<typeof VariablesSummaryTable>,
    'type'
  >
) {
  return (
    <VariablesSummaryTable
      {...props}
      type="files"
    />
  )
}

export { FilesSummaryTable }

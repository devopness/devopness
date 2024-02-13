import React from 'react'

import { VariablesSummaryTable } from 'src/pages/Variables/Summary'

function FilesSummaryTable(
  props: Omit<
    React.ComponentPropsWithoutRef<typeof VariablesSummaryTable>,
    'type'
  >
) {
  return (
    <VariablesSummaryTable
      {...props}
      type="file"
    />
  )
}

export { FilesSummaryTable }

import React from 'react'

import { useProcesses } from 'app/redux/processes'
import { navigate } from '@reach/router'
import SubMenu from 'app/components/core/SubMenu'
import TableLayout from 'app/components/core/TableLayout'

import ProcessesTable from './ProcessesTable'

import { Container } from './styled'

const Processes = () => {
  const { processes, deleteProcess } = useProcesses()

  const onDeleteProcess = (id) => {
    deleteProcess(id)
  }
  const menu = {
    titles: ['All processes'],
    buttons: [
      {
        label: 'Create',
        onClick: () => navigate('new/')
      }
    ]
  }

  return (
    <>
      <SubMenu menu={menu} />
      <Container>
        {
          processes &&
          <TableLayout>
            <ProcessesTable data={processes.data} onDelete={onDeleteProcess} />
          </TableLayout>
        }
      </Container>
    </>
  )
}

export default Processes

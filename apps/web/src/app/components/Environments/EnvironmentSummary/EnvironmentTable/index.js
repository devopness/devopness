import React, { useState, useEffect } from 'react'
import moment from 'moment'
import { navigate, useParams } from '@reach/router'

import { useEnvironments } from 'app/redux/environments'
import useActionsReconciliation from 'app/hooks/actionsReconciliation'

import Loader from 'app/components/core/Loader'
import DeleteDialog from 'app/components/core/DeleteDialog'

import { Column } from 'app/components/core/Table'

import {
  Table,
  Button,
  ButtonIcon,
  Container,
  ActionsControl
} from './styled'

import { FiXCircle, FiEdit3 } from 'react-icons/fi'

const columns = [
  { id: 'type', name: 'Type' },
  { id: 'name', name: 'Name' },
  { id: 'created_at', name: 'Create date' },
  { id: 'actions', name: 'Actions' },
]

const EnvironmentTable = () => {
  const [isOpen, setDialogOpen] = useState(false)
  const [item, setDeleteItem] = useState({})
  const { projectId } = useParams()

  const { environments: { data }, deleteEnvironment, fetchEnvironmentsByProjectId } = useEnvironments()

  const environments = useActionsReconciliation(data, 'environments')

  const handleDialogOpen = (id) => {
    const environment = data.find(env => env.id === id)
    setDeleteItem(environment)
    setDialogOpen(true)
  }

  useEffect(() => {
    fetchEnvironmentsByProjectId()
  }, [])

  return (
    environments
      ? <Container>
        <DeleteDialog
          hearderTitle='Do you really want to delete this Environment?'
          label='This environment has no link with any entity.'
          labelFormDelete='Type the name of the key to be DELETED and click confirm'
          isOpen={isOpen}
          item={item}
          onDelete={() => deleteEnvironment(item.id)}
          handleClose={() => setDialogOpen(false)}
        />

        <Table
          lastOnRight
          data={environments}
          columns={columns}
        >
          <Column columnId='type' size={2} />

          <Column columnId='name' size={2} />

          <Column columnId='created_at' size={2}>
            {value => moment(value).format('DD MMM YYYY, HH:mm a')}
          </Column>

          <Column columnId='actions' size={3}>
            {(value, id) => {
              return (
                <ActionsControl key={id} >
                  <ButtonIcon
                    color={'secondaryVariant'}
                    background={'white'}
                    onClick={() => handleDialogOpen(id)}
                  >
                    <FiXCircle fontSize={20} />
                  </ButtonIcon>

                  <ButtonIcon
                    color={'secondaryVariant'}
                    background={'white'}
                    onClick={() => navigate(`/projects/${projectId}/environments/${id}/edit/`)}
                  >
                    <FiEdit3 fontSize={20} />
                  </ButtonIcon>

                  <Button
                    small
                    borderOpacity={0.8}
                    color={'white'}
                    background={'primary'}
                    variant={'outlined'}
                  >
                    LINK SERVERS
                  </Button>
                </ActionsControl>
              )
            }
            }
          </Column>
        </Table>
      </Container>
      : <Loader variant='circle' />
  )
}

export default EnvironmentTable

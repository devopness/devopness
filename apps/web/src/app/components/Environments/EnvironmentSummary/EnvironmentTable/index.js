import React from 'react'
import moment from 'moment'

import { useEnvironments } from 'app/redux/environments'
import useActionsReconciliation from 'app/hooks/actionsReconciliation'

import Loader from 'app/components/core/Loader'

import { Column } from 'app/components/core/Table'
import {
  Table,
  Button,
  ButtonIcon,
  Container,
  ActionsControl
} from './styled'

import { FiXCircle, FiEdit3 } from "react-icons/fi"

const columns = [
  { id: 'type', name: 'Type' },
  { id: 'name', name: 'Name' },
  { id: 'created_at', name: 'Create date' },
  { id: 'actions', name: 'Actions' },
];

const EnvironmentTable = () => {
  const { environments: { data } } = useEnvironments();

  const environmentsData = useActionsReconciliation(data, 'environments');

  if (!environmentsData) {
    return null;
  }

  return (
    environmentsData
      ? <Container>
        <Table
          lastOnRight
          data={environmentsData}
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
                    small
                    borderOpacity={0.8}
                    color={'secondaryVariant'}
                    background={'white'}
                    variant={'outlined'}
                  >
                   <FiXCircle fontSize={20}/>
                  </ButtonIcon>

                  <ButtonIcon
                    small
                    borderOpacity={0.8}
                    color={'secondaryVariant'}
                    background={'white'}
                    variant={'outlined'}
                  >
                    <FiEdit3 fontSize={20}/>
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

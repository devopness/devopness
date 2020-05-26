import styled from 'styled-components'
import { FiXCircle } from 'react-icons/fi'

import { getColor } from 'app/helpers/theme'

const ActionsContainer = styled.div`
  display: flex;
  justify-content: flex-end;
`

const DeleteButton = styled(FiXCircle)`
  font-size: 22px;
  color: ${getColor('error')};
  cursor: pointer;
`

export {
  ActionsContainer,
  DeleteButton
}

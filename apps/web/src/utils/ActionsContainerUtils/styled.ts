import styled from 'styled-components'

export const ActionsContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  min-width: 130px;
  gap: 5px;

  &:has(button:only-child) {
    justify-content: center;
  }

  > button {
    margin: 0 5px;
  }
`

export const ActionButtonWrapper = styled.div`
  border-radius: 15px;
  cursor: not-allowed;
`

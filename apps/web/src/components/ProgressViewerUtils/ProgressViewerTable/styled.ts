import styled from 'styled-components'

export const FlexContainer = styled.div`
  display: flex;
  justify-content: space-between;

  @media (max-width: 768px) {
    gap: 16px;
    flex-direction: column;
  }
`

export const DrawerContainer = styled.main`
  width: 100%;
  box-sizing: border-box;

  tr:has(button[data-log-toggle]:enabled) {
    cursor: pointer;
  }
`

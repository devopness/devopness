import styled from 'styled-components'

const StyledCardListContainer = styled.section`
  padding: 0px 30px;
  padding-top: 42px;
`

const StyledGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  grid-gap: 42px 30px;
  padding-bottom: 42px;
  width: 100%;
`

export { StyledCardListContainer, StyledGrid }

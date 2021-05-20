import styled from 'styled-components'

export const Container = styled.section`
  padding: 0px 30px;
  padding-top: 42px;
`

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  grid-auto-rows: 105px;
  grid-gap: 42px 30px;
  width: 100%;
  padding-bottom: 42px;
`

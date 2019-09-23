import styled from 'styled-components'

export const Container = styled.div`
  padding: 2em 0;
  text-align: center;
  font-weight: bold;
  text-transform: uppercase;

  &&& > p {
    font-size: .8em;
  }

  & img {
    margin: 0 .5em;
    vertical-align: middle;
  }
`

import styled from 'styled-components'

const Italic = styled.i`
  padding-right: 0.25em; // NOTE: default HTML space between words, using 'word-spacing: normal'
`

const Container = styled.div`
  width: 90%;
  margin: 0 auto;

  @media (min-width: 1024px) {
    width: 60%;
  }
`

export { Italic, Container }

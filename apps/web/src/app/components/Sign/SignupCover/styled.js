import styled from 'styled-components'

import CoreCover from 'app/components/core/Cover'

export const Cover = styled(CoreCover)`
  justify-content:space-around;
  grid-template-rows:1fr 1fr;
  padding:2em;
  max-width:100vh;
  box-sizing:border-box;
  & h5 {
    padding: 40px 8%;
  }
  & video{
    max-width:100%;
  }
  
`

export const Container = styled.div`
  /* overflow: hidden; */
`

import React from 'react'

import {
  AvatarLoading,
  LoadingIcon,
  LoadingBar,
  LoadingBarLink,
  Container,
  Grid,
  Header,
  Footer,
} from './styled'

function CardLoading() {
  return (
    <Container>
      <Header>
        <Grid>
          <AvatarLoading />
          <LoadingBar />
        </Grid>
      </Header>
      <Footer>
        <LoadingIcon />
        <LoadingBarLink />
      </Footer>
    </Container>
  )
}

export default CardLoading

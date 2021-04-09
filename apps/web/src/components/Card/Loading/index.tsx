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

const CardLoading = () => (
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

export default CardLoading

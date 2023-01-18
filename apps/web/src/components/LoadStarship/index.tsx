import React, { memo } from 'react'

import effectLoadStarshipDevopnessGif from 'src/assets/images/effect_load_starship_devopness.gif'
import { Container, Gif } from './styled'

interface LoadStarshipProps {
  fullContainer?: boolean
}

const LoadStarship: React.FC<LoadStarshipProps> = ({ fullContainer }) => (
  <Container fullContainer={fullContainer}>
    <Gif
      src={effectLoadStarshipDevopnessGif}
      alt="This is an animated GIF image of the devopness starship"
    />
  </Container>
)

export default memo(LoadStarship)

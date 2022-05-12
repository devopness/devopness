// import React from 'react'

// import { storiesOf } from '@storybook/react'
// import { withKnobs, radios } from '@storybook/addon-knobs'

// import styled from 'styled-components'

// import Container from '../Container'
// import Illustration from '.'

// import { getImageAssetURLFor } from '../../../helpers/assets'

// const LOGO_PNG = getImageAssetURLFor('logo.png')
// const REPO_CONNECT_PNG = getImageAssetURLFor('repo-connect.png')
// const LOGO_DEVOPNESS_ALFA_PNG = getImageAssetURLFor('logo_devopness_alfa.png')
// const UPLOAD_LOGO_SVG = getImageAssetURLFor('upload_logo_512px-01.svg')
// const WOLF_AVATAR_SVG = getImageAssetURLFor('wolf_avatar.svg')
// const TETRIS_LOADER_GIF = getImageAssetURLFor('tetris-loader.gif')
// const LOADER_GIF = getImageAssetURLFor('loader.gif')
// const LAUNCH_GIF = getImageAssetURLFor('launch.gif')
// const UBUNTU_SVG = getImageAssetURLFor('ubuntu_dvpn.svg')

// type StyledProps = {
//   imagePath: string
// }

// const WrapperContainer = styled.div`
//   width: 100%;
//   height: 100%;
//   max-width: 84px;
//   max-height: 84px;
// `

// const Img = styled.img`
//   margin: 0;
//   padding: 0;
//   max-width: 100%;
//   height: auto;
// `

// const ImageSVG = styled.div<StyledProps>`
//   background: ${(props) => `url(${props.imagePath})`};
//   background-position: center;
//   background-size: contain;
//   background-repeat: no-repeat;
//   height: 84px;
//   width: 84px;
// `

// export const Default = () => {
//   const optionsImages = {
//     image1: LOGO_PNG,
//     image2: REPO_CONNECT_PNG,
//     image3: LOGO_DEVOPNESS_ALFA_PNG,
//   }

//   const imageSelected = radios('Images:', optionsImages, optionsImages.image1)

//   return (
//     <Container>
//       <Illustration>
//         <WrapperContainer>
//           <Img src={imageSelected} />
//         </WrapperContainer>
//       </Illustration>
//     </Container>
//   )
// }

// export const Gifs = () => {
//   const optionsImages = {
//     image1: LOADER_GIF,
//     image2: LAUNCH_GIF,
//     image3: TETRIS_LOADER_GIF,
//   }

//   const imageSelected = radios('Images:', optionsImages, optionsImages.image1)

//   return (
//     <Container>
//       <Illustration>
//         <WrapperContainer>
//           <Img src={imageSelected} />
//         </WrapperContainer>
//       </Illustration>
//     </Container>
//   )
// }

// export const SVG = () => {
//   const optionsImages = {
//     image1: UBUNTU_SVG,
//     image2: UPLOAD_LOGO_SVG,
//     image3: WOLF_AVATAR_SVG,
//   }

//   const imageSelected = radios('Images:', optionsImages, optionsImages.image1)

//   return (
//     <Container>
//       <Illustration>
//         <WrapperContainer>
//           <ImageSVG imagePath={imageSelected} />
//         </WrapperContainer>
//       </Illustration>
//     </Container>
//   )
// }

// storiesOf('Forms/Illustration', module)
//   .addDecorator(withKnobs)
//   .add('Default', () => <Default />)
//   .add('Gifs', () => <Gifs />)
//   .add('SVG', () => <SVG />)

export {}

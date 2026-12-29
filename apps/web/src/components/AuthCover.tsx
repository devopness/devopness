import { Cover, getColor } from '@devopness/ui-react'
import boyOnClouds from 'src/assets/images/boy-on-clouds.svg'
import signupScene from 'src/assets/images/signup_devopness_original-min.gif'
import styled from 'styled-components'

const Panel = styled(Cover)`
  position: relative;
  overflow: hidden;
  height: 100svh;
  grid-template-rows: 82px 1fr 82px;
`

const Scene = styled.div`
  position: relative;
  width: min(400px, 80%, 68svh);
  aspect-ratio: 504 / 622;
  margin: auto;
  z-index: 1;

  img {
    position: absolute;
    top: calc(100% * 72 / 622);
    left: 0;
    width: 100%;
    height: auto;
  }
`

const SignupBackground = styled.div`
  /* Keep the icons and desk around the character in the original 504 × 622 GIF. */
  position: absolute;
  inset: 0;
  background: url(${signupScene}) center / contain no-repeat;
  clip-path: polygon(
    0 0,
    100% 0,
    100% 40%,
    78% 40%,
    78% 16%,
    55% 16%,
    55% 10%,
    43% 10%,
    43% 16%,
    19% 16%,
    19% 40%,
    0 40%,
    0 58.5%,
    39% 58.5%,
    39% 61%,
    72% 61%,
    72% 58.5%,
    100% 58.5%,
    100% 100%,
    0 100%
  );
`

const Sky = styled(Panel)`
  &::before,
  &::after {
    content: '';
    position: absolute;
    inset: 50% 0 0;
    background:
      radial-gradient(ellipse at 50% 100%, currentColor 70%, transparent 71%) 0
        0 / 25% 88px repeat-x,
      linear-gradient(currentColor, currentColor) 0 88px / 100% 100% no-repeat;
  }

  &::before {
    color: ${getColor('purple.400')};
  }

  &::after {
    color: ${getColor('white')};
    top: 55%;
    background-position:
      12.5% 0,
      0 88px;
  }
`

function AuthCover({ page }: { page: 'signin' | 'signup' }) {
  const isSignIn = page === 'signin'
  const Background = isSignIn ? Sky : Panel

  return (
    <Background
      minWidth="1024px"
      backgroundColor={isSignIn ? 'purple.800' : 'indigo.10'}
      logo={isSignIn ? 'white' : 'colored'}
    >
      <Scene>
        {!isSignIn && <SignupBackground />}
        <img
          src={boyOnClouds}
          alt=""
          width={504}
          height={290}
        />
      </Scene>
    </Background>
  )
}

export { AuthCover }

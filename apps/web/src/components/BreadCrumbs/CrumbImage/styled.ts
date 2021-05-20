import styled, { keyframes } from 'styled-components'

import { getColor } from '../../../helpers/theme'
import { getImageAssetURLFor } from '../../../helpers/assets'

import { ImageThemes } from '.'

const logoDevopness = getImageAssetURLFor('logo_devopness_symbol.png')
const logoDevopnessComplete = getImageAssetURLFor('logo_devopness_complete.png')
const logoDevopnessDark = getImageAssetURLFor('logo_devopness_symbol_dark.png')
const logoDevopnessCompleteDark = getImageAssetURLFor(
  'logo_devopness_complete_dark.png'
)

interface ThemeProps {
  logoCompleted: any
  logo: any
}

interface StyledProps {
  last?: boolean
  borderColor: string
}

interface ContentImageProps {
  theme: ImageThemes
  animationHideAndResizeImage: boolean
}

const themes: Record<string, ThemeProps> = {
  purple: {
    logoCompleted: logoDevopnessComplete,
    logo: logoDevopness,
  },
  dark: {
    logoCompleted: logoDevopnessCompleteDark,
    logo: logoDevopnessDark,
  },
}

export const Container = styled.article<StyledProps>`
  display: flex;
  justify-items: end;
  align-items: center;
  position: relative;
  cursor: pointer;
  transition: background-color 0.5s;
  background-color: white;
  height: 100%;
  -webkit-box-sizing: border-box; /* Safari/Chrome, other WebKit */
  -moz-box-sizing: border-box; /* Firefox, other Gecko */
  box-sizing: border-box; /* Opera/IE 8+ */

  &:before {
    content: '';
    width: 100%;
    height: 1px;
    position: absolute;
    bottom: -1px;
    background-color: ${(props) => (props.last ? '#FFF' : props.borderColor)};
    z-index: 5;

    @media screen and (min--moz-device-pixel-ratio: 0) {
      left: -2px;
      padding: 0 1px;
    }
  }

  &:after {
    position: absolute;
    right: -23px;
    content: '';
    width: 44px;
    height: 44px;
    border-radius: 0px 10px 0px 0px;
    border: 1px solid ${getColor('stroke')};
    border-bottom: 0px;
    border-left: 0px;
    transform-origin: 50% 50%;
    transform: rotate(45deg);
    background-color: white;
    transition: background-color 0.5s;
    z-index: 4;
  }

  &:hover {
    background-color: ${getColor('background')};

    &:after {
      background-color: ${getColor('background')};
    }
  }
`

export const NodeContent = styled.div`
  display: flex;
  align-items: center;
  width: max-content;
  height: 63px;
  z-index: 5;
`

const handleAnimationFadeInLeft = (themeValue: string) => {
  const theme = themes[themeValue]

  return keyframes`
    0% {
      opacity: 1;
      background-image: url(${theme.logo});
      background-repeat: no-repeat;
      background-size: contain;
      width: 23px;
    }
    20% {
      opacity: 0.3;
      background-image: url(${theme.logo});
      background-repeat: no-repeat;
      background-size: contain;
      width: 26px;
    }
    35% {
      opacity: 0.1;
      background-image: url(${theme.logo});
      background-repeat: no-repeat;
      background-size: contain;
      width: 58px;
    }
    50% {
      opacity: 0;
      background-image: url(${theme.logoCompleted});
      background-repeat: no-repeat;
      background-size: contain;
      width: 65px;
    }
    65% {
      opacity: 0.1;
      background-image: url(${theme.logoCompleted});
      background-repeat: no-repeat;
      background-size: contain;
      width: 85px;
    }
    80% {
      opacity: 0.3;
      background-image: url(${theme.logoCompleted});
      background-repeat: no-repeat;
      background-size: contain;
      width: 104px;
    }
    100% {
      opacity: 1;
      background-image: url(${theme.logoCompleted});
      background-repeat: no-repeat;
      background-size: contain;
      width: 130px;
    }
  }`
}

const handleAnimationFadeInRigth = (themeValue: string) => {
  const theme = themes[themeValue]

  return keyframes`
    0% {
      opacity: 1;
      background-image: url(${theme.logoCompleted});
      background-repeat: no-repeat;
      background-size: contain;
      width: 130px;
    }
    20% {
      opacity: 0.3;
      background-image: url(${theme.logoCompleted});
      background-repeat: no-repeat;
      background-size: contain;
      width: 104px;
    }
    35% {
      opacity: 0.1;
      background-image: url(${theme.logoCompleted});
      background-repeat: no-repeat;
      background-size: contain;
      width: 85px;
    }
    50% {
      opacity: 0;
      background-image: url(${theme.logo});
      background-repeat: no-repeat;
      background-size: contain;
      width: 65px;
    }
    65% {
      opacity: 0.1;
      background-image: url(${theme.logo});
      background-repeat: no-repeat;
      background-size: contain;
      width: 58px;
    }
    80% {
      opacity: 0.3;
      background-image: url(${theme.logo});
      background-repeat: no-repeat;
      background-size: contain;
      width: 26px;
    }
    100% {
      opacity: 1;
      background-image: url(${theme.logo});
      background-repeat: no-repeat;
      background-size: contain;
      width: 23px;
    }
  `
}

const handleAnimations = (
  theme: string = 'purple',
  hideAndResizeImage: boolean
) => {
  if (hideAndResizeImage) {
    return handleAnimationFadeInRigth(theme)
  }
  return handleAnimationFadeInLeft(theme)
}

export const ContentImage = styled.div<ContentImageProps>`
  max-width: 130px;
  width: auto;
  height: 21px;
  margin-left: 30px;
  margin-right: 7px;
  background-image: ${(props) => {
    if (props.theme === ImageThemes.Dark) {
      return props.theme && `url(${themes.dark.logoCompleted})`
    }
    return props.theme && `url(${themes.purple.logoCompleted})`
  }};
  background-repeat: no-repeat;
  background-size: contain;
  animation: ${(props) =>
    handleAnimations(props.theme, props.animationHideAndResizeImage)};
  animation-duration: 0.3s;
  animation-timing-function: linear;
  animation-fill-mode: forwards;
  animation-iteration-count: 1;
  z-index: 5;
`

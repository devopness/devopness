import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import styled, { keyframes } from 'styled-components'

import { ImageThemes } from '.'

const logoDevopness = getImageAssetURLFor('logo-symbol-devopness.svg')
const logoDevopnessComplete = getImageAssetURLFor('logo-devopness-primary.svg')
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
}

interface ContentImageProps {
  theme: ImageThemes
  // transient prop to avoid forwarding to DOM
  $animationHideAndResizeImage: boolean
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
  height: 100%;
  z-index: 10;
  position: relative;
  cursor: pointer;

  &:hover svg {
    fill: ${getColor('indigo.10')};
  }
`

export const NodeContent = styled.div`
  display: flex;
  align-items: center;
  width: max-content;
  height: 65px;
  background-color: white;

  ${Container}:hover & {
    background-color: ${getColor('indigo.10')};
  }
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
  `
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
  width: ${(props) => (props.$animationHideAndResizeImage ? '23px' : '130px')};
  height: 21px;
  margin-left: 30px;
  margin-right: 7px;
  background-image: ${(props) => {
    const themeKey = props.theme === ImageThemes.Dark ? 'dark' : 'purple'
    const image = props.$animationHideAndResizeImage
      ? themes[themeKey].logo
      : themes[themeKey].logoCompleted
    return `url(${image})`
  }};
  background-repeat: no-repeat;
  background-size: contain;
  animation: ${(props) =>
    handleAnimations(props.theme, props.$animationHideAndResizeImage)};
  animation-duration: 0.3s;
  animation-timing-function: linear;
  animation-fill-mode: forwards;
  animation-iteration-count: 1;
  z-index: 5;
`

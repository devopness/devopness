import styled, { keyframes } from 'styled-components'

import { getColor } from 'src/helpers/theme'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { ArrowShape } from 'src/components/Shared/Arrow/styled'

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
  height: 100%;
  z-index: 10;
  position: relative;
  cursor: pointer;

  &:hover ${ArrowShape} {
    fill: ${getColor('background')};
  }
`

export const NodeContent = styled.div`
  display: flex;
  align-items: center;
  width: max-content;
  height: 63px;
  background-color: white;

  ${Container}:hover & {
    background-color: ${getColor('background')};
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

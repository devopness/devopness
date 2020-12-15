import styled, { keyframes, css } from 'styled-components'

import { getColor } from '../../../app/helpers/theme'
import currentRoute from '../../../app/helpers/currentRoute'

import { ImageThemes } from '.'

import logoDevopness from 'assets/images/logo_devopness_symbol.png'
import logoDevopnessComplete from 'assets/images/logo_devopness_complete.png'
import logoDevopnessDark from 'assets/images/logo_devopness_symbol_dark.png'
import logoDevopnessCompleteDark from 'assets/images/logo_devopness_complete_dark.png'

interface ThemeProps {
  logoCompleted: any;
  logo: any;
}

const themes: Record<string, ThemeProps> = {
  'purple': {
    logoCompleted: logoDevopnessComplete,
    logo: logoDevopness
  },
  'dark': {
    logoCompleted: logoDevopnessCompleteDark,
    logo: logoDevopnessDark
  },
}

interface StyledProps {
  last?: boolean;
  primaryColor?: string;
}

interface ContentImageProps {
  theme: ImageThemes;
  animationHideAndResizeImage: boolean;
}

const getBGColor = (props: StyledProps) => {
  if (props?.last) {
    return '#FFF'
  } else if (props?.primaryColor) {
    return props.primaryColor
  } else {
    return currentRoute().stroke
  }
}

export const Container = styled.article<StyledProps>`
  display: flex;
  justify-items: end;
  align-items: center;
  position: relative;
  cursor: pointer;
  transition: background-color 0.5s;
  background-color: white;

  &:before {
    content: '';
    width: 100%;
    height: 1px;
    position: absolute;
    bottom: -1px;
    background-color: ${(props) => getBGColor(props)};
    z-index: 5;

    @media screen and (min--moz-device-pixel-ratio:0) {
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
    border-radius: 0px 10px 0px 0px ;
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

const handleAnimationFadeInLeft = (themeValue: string = 'purple') => {
  const theme = themes[themeValue]

  return keyframes`
    0% {
      opacity: 1;
      background-image: url(${theme.logo});
      background-repeat: no-repeat;
      width: 23px;
    }
    30% {
      opacity: 0;
      background-image: url(${theme.logo});
      background-repeat: no-repeat;
      width: 40px;
    }
    60% {
      opacity: 0.3;
      background-image: url(${theme.logoCompleted});
      background-repeat: no-repeat;
      width: 80px;
    }
    100% {
      opacity: 1;
      background-image: url(${theme.logoCompleted});
      background-repeat: no-repeat;
      width: 130px;
    }
  }`;
}

const handleAnimationFadeInRigth = (themeValue: string) => {
  const theme = themes[themeValue]

  return keyframes`
    0% {
      opacity: 1;
      background-image: url(${theme.logoCompleted});
      background-repeat: no-repeat;
      width: 130px;
    }
    30% {
      opacity: 0;
      background-image: url(${theme.logoCompleted});
      background-repeat: no-repeat;
      width: 80px;
    }
    60% {
      opacity: 0.3;
      background-image: url(${theme.logo});
      background-repeat: no-repeat;
      width: 40px;
    }
    100% {
      opacity: 1;
      background-image: url(${theme.logo});
      background-repeat: no-repeat;
      width: 23px;
    }
  `;
}

const handleAnimations = (theme: string, animationHideAndResizeImage: boolean) => {
  if (animationHideAndResizeImage) {
    return handleAnimationFadeInRigth(theme)
  } else {
    return handleAnimationFadeInLeft(theme)
  }
}

export const ContentImage = styled.div<ContentImageProps>`
  margin-left: 30px;
  margin-right: 7px;
  width: 23px;
  height: 21px;
  opacity: 1;
  background-image: ${(props) => {
    if (props.theme === ImageThemes.Dark) {
      return props.theme && `url(${themes.dark.logo})`
    }
    return props.theme && `url(${themes.purple.logo})`
  }
  };
  background-repeat: no-repeat;
  animation: ${(props) => handleAnimations(props.theme, props.animationHideAndResizeImage)} 0.3s ease-in forwards;
  z-index: 5;
`

import React from 'react'

import { get, omit } from 'lodash'
import { css } from 'styled-components'

import type { Flatten } from 'src/utils/type-guards'

const breakpoints = {
  xxSmall: 380,
  xSmall: 576,
  small: 768,
  medium: 1024,
  large: 1365,
  xLarge: 1500,
  xxLarge: 1920,
}

const isMobile = () => window.innerWidth < breakpoints.medium

const mediaQueryUpTo = (breakpoint: string, styles: string) => css`
  @media (max-width: ${get(breakpoints, breakpoint, 'small')}px) {
    ${styles}
  }
`

const theme = {
  colors: {
    // The following properties do not follow the updated pattern, please avoid using it; use tailwind object below instead
    // TODO: refactor all colors to tailwind pattern and fix all code usage
    // Task: https://devopness.atlassian.net/browse/DVN-12974 (once done, remove the comments)
    primary: '#786efd',
    secondary: '#2e364e',
    secondaryVariant: '#bdc4d3',
    inputFontColor: '#afb8c9',
    lightPrimary: '#786efd75',
    lightHighlight: '#d6d3fd',
    running: '#f89532',
    success: '#00d756',

    navigationActivePage: '#cac7fc',
    navigationActiveSection: '#f6f8ff',

    purple: '#786efd99',

    success50: '#0CD356',
    success40: '#9EEDBB',
    success20: '#CEF6DD',
    success10: '#EDF9EE',

    progress50: '#FDB762',
    progress40: '#FEE2C0',
    progress20: '#FFF1E0',
    progress10: '#FFF6EF',

    failed50: '#FD595C',
    failed40: '#FEBDBE',
    failed20: '#FFDEDE',
    failed10: '#FFE8E8',

    gray50: '#9198A5',
    gray35: '#4a526a',
    gray30: '#828795',
    gray20: '#E3E8F9',
    gray10: '#72798f',
    gray5: '#42495A',
    gray: '#ABB4C5',
    grayBackground: '#F5F6FF',

    error: '#fd595c',
    lightError: '#FFDEDE',
    alert: '#fff793',
    white: '#FFFFFF',
    none: 'none',
    stroke: '#E3E8F9',
    modalHeader: '#F3F7FE',
    background: '#f8faff',
    transparent: 'transparent',

    lightEnvironment: '#FFF6F0',
    lightTeams: '#FDF5FF',
    lightServer: '#EBFAFB',
    lightDaemon: '#EDF2F3',
    lightNetworkRule: '#FFF9F0',
    lightSshKey: '#FFF3F3',
    lightCronJob: '#F6F4E7',
    lightService: '#FAF8F1',
    lightProvider: '#F5F6FF',
    lightApplications: '#f2f2fa',
    lightRoles: '#e0f7fa',
    lightNetwork: '#F6FFFE',
    lightSubnet: '#F6FFFE',

    loadingSkeleton: '#DFE4FD',

    // NOTE: the object below follows a token syntax like TailwindCSS,
    // and will be migrated to it in the future
    //
    // If tailwind was added, this object is deprecated
    //
    // Read more @ https://devopness.slab.com/posts/colors-vk528bbn
    tailwind: {
      black: '#000000',
      blue: {
        950: '#2e364e', // secondary
        700: '#0064a5',
        600: '#016ee9',
        500: '#0496f5',
        400: '#96c7fe',
        300: '#b9daff',
        250: '#cac7fc', // navigationActivePage
        200: '#dfe4fd',
        150: '#dfe6ff',
        100: '#dcecff',
        75: '#e6ecff', // navigationHover
        70: '#e8f6ff',
        50: '#f2f2fa', // lightApplications
        25: '#f5f6ff', // grayBackground | lightProvider
        15: '#f6f8ff', // navigationActiveSection
        10: '#f8faff', // background
      },
      brown: {
        400: '#b5a7a2',
      },
      cyan: {
        950: '#537e8c',
        450: '#00d7d7',
        350: '#02e0d1',
        100: '#ebfafb', // lightServer
        50: '#edf2f3', // lightDaemon
        10: '#f6fffe', // lightNetwork | lightSubnet
      },
      fuchsia: {
        600: '#d000ff',
        10: '#fdf5ff', // lightTeams
      },
      gray: {
        600: '#2e374e',
        500: '#4a526a',
        450: '#72798f',
        425: '#9198a5', // gray50
        400: '#9196a4', // gray30
        375: '#abb4c5', // gray
        350: '#b0b3bc',
        300: '#dfe4fd',
        250: '#e3e8f9', // stroke | gray20
        200: '#f5f6ff',
        100: '#f6f6f6',
      },
      green: {
        600: '#0cd356', // success50
        300: '#9eedbb', // success40
        200: '#b6f2cc',
        150: '#cef6dd', // success20
        100: '#edf9ee', // success10
      },
      orange: {
        600: '#ff8700',
        500: '#f8bf4d',
        400: '#fdba62',
        50: '#fff6f0', // lightEnvironment
        10: '#fff9f0', // lightNetworkRule
      },
      purple: {
        500: '#786efd', // primary
        400: '#cac7fc', // navigationActivePage
        100: '#f2f1ff',
        50: '#f2f2fa',
      },
      red: {
        500: '#fd595c', // failed50 | error
        450: '#ff6666',
        400: '#f67771',
        300: '#febdbe', // failed40
        200: '#fecdce', // failed20
        150: '#ffdede', // lightError
        100: '#ffe8e8',
        50: '#fff3f3', // lightSshKey
      },
      transparent: 'transparent',
      white: '#ffffff',
      yellow: {
        700: '#a39015',
        600: '#fab01c',
        400: '#fdb762', // progress50
        300: '#fdd88e',
        250: '#fee2c0', // progress40
        200: '#feebc6',
        150: '#fff1e0', // progress20
        125: '#f6f4e7', // lightCronJob
        100: '#fffcf5',
        50: '#faf8f1', // lightService
      },
    },
  },

  counterColors: [
    '#786efd',
    '#fcc139',
    '#fd6ef3',
    '#8fbeff',
  ],

  miniCardBg: [
    '#b388ff',
    '#fcc139',
    '#a0dab5',
    '#fd786e',
    '#62a9ff',
    '#cecbdb',
    '#ff9643',
    '#f2fb6e',
    '#bcaaa4',
    '#ffd7ac',
    '#fd6ef3',
  ],

  fonts: {
    segoe: 'Segoe UI',
    robotoDefault: 'Roboto',
    robotoMono: 'Roboto+Mono',
    robotoMontserrat: 'Montserrat',
    fallback: 'Helvetica Neue, Arial, sans-serif',
  },
} as const

type ColorMapper = Flatten<typeof theme.colors>
/**
 * Type of a Color, managed through theme helper
 */
type Color = keyof ColorMapper
type DEPRECATED_Color = Exclude<Color, `tailwind.${string}`>
type UPDATED_Color = Extract<Color, `tailwind.${string}`>
/**
 * Type of a Font, managed through theme helper
 */
type Font = keyof typeof theme.fonts

interface GetColorParamsOptions {
  /** @deprecated use of non `tailwind.*` keys to access colors */
  (color: DEPRECATED_Color): ColorMapper[keyof ColorMapper]
  (color: UPDATED_Color): ColorMapper[keyof ColorMapper]
}

// TODO: enable this implementation after transtitioning to new pattern
//
// * During transition, it is more important to have a deprecation warning
// * than to see the returned hex value; and I could not use both function
// * patterns at the same time: deprecate function signature and infer
// * result from param
//
// function getColor<TColor extends Color>(color: TColor): ColorMapper[TColor] {
//   return get(
//     theme,
//     `colors.${color}`,
//     theme.colors.primary
//   ) as unknown as ColorMapper[TColor]
// }

const getColor: GetColorParamsOptions = (color) =>
  get(theme, `colors.${color}`, theme.colors.primary)

const getBgColor: GetColorParamsOptions = (color) =>
  get(theme, `colors.${color}`, theme.colors.background)

const getCounterColor = (index: number) => {
  const colors = theme.counterColors
  return index + 1 <= colors.length
    ? colors[index]
    : colors[(index + 1) % colors.length]
}

const getPropsColor =
  (defaultColor: UPDATED_Color = 'tailwind.purple.500') =>
  ({ color = defaultColor }: { color?: UPDATED_Color }) =>
    getColor(color)

const getMiniCardBackground = (index: number) => {
  const bgColors = theme.miniCardBg
  return index + 1 <= bgColors.length
    ? bgColors[index]
    : bgColors[(index + 1) % bgColors.length]
}

const getPropsBackground =
  (defaultColor: UPDATED_Color = 'tailwind.blue.10') =>
  ({ background = defaultColor }: { background?: UPDATED_Color }) =>
    getBgColor(background)

const getFont = (font: Font = 'robotoMontserrat') =>
  get(theme, `fonts.${font}`, 'fallback')

/** @param opacity {number} Float (0-1) */
const getOpacity = (color: string, opacity: number) =>
  `${color}${(opacity * 255).toString(16)}`

/** Filter props used only on styles */
const propsFilter =
  (Component: typeof React.Component, propsList = []) =>
  (props: any) => <Component {...omit(props, propsList)} />

export default theme

export type { UPDATED_Color as Color, DEPRECATED_Color }

export {
  breakpoints,
  isMobile,
  mediaQueryUpTo,
  getColor,
  getBgColor,
  getCounterColor,
  getPropsColor,
  getMiniCardBackground,
  getPropsBackground,
  getFont,
  getOpacity,
  propsFilter,
}

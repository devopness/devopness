import React from 'react'

import { get, omit } from 'lodash'
import { css } from 'styled-components'

import { isObjectKeyValidator } from 'src/utils/type-guards'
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
    amber: {
      800: '#a39015',
      500: '#fab01c',
      400: '#fdb762', // progress50
      300: '#fdd88e',
      200: '#fee2c0', // progress40
      150: '#feebc6',
      100: '#fff1e0', // progress20
      50: '#fff6ef', // progress10
      10: '#fffcf5',
    },
    black: '#000000',
    blue: {
      950: '#2e374e', // secondary
      800: '#2e364e',
      750: '#37436b',
      700: '#0064a5',
      600: '#016ee9',
      500: '#0496f5',
      400: '#96c7fe',
      300: '#b9daff',
      100: '#dcecff',
      50: '#e8f6ff',
      25: '#eef2ff',
    },
    brown: {
      400: '#b5a7a2',
      50: '#faf8f1', // lightService
    },
    cyan: {
      800: '#537e8c',
      400: '#00d7d7',
      300: '#02e0d1',
      200: '#e0f7fa', // lightRoles
      100: '#ebfafb', // lightServer
      50: '#f6fffe', // lightNetwork | lightSubnet
    },
    fuchsia: {
      600: '#d000ff',
      10: '#fdf5ff', // lightTeams
    },
    gray: {
      900: '#42495a', // gray5
      800: '#828795', // gray30
      615: '#9198a5', // gray50
      600: '#9196a4',
      500: '#b0b3bc',
      400: '#afb8c9', // inputFontColor
      300: '#bdc4d3', // secondaryVariant
      200: '#f3f7fe', // modalHeader
    },
    green: {
      800: '#57b261',
      600: '#0cd356', // success50
      300: '#9eedbb', // success40
      200: '#b6f2cc',
      150: '#cef6dd', // success20
      125: '#effff1',
      100: '#edf9ee', // success10
    },
    indigo: {
      100: '#f5f6ff', // grayBackground | lightProvider
      50: '#f6f8ff', // navigationActiveSection
      10: '#f8faff', // background
    },
    orange: {
      700: '#f89532', // running
      600: '#ff8700',
      500: '#f8bf4d',
      400: '#fdba62',
      100: '#f6f4e7', // lightCronJob
      50: '#fff6f0', // lightEnvironment
      10: '#fff9f0', // lightNetworkRule
    },
    purple: {
      800: '#786efd', // primary | purple (99%) | lightPrimary (75%)
      400: '#cac7fc', // navigationActivePage
      300: '#dfe4fd', // loadingSkeleton
      275: '#dfe6ff',
      250: '#e6ecff', // navigationHover
      100: '#f2f1ff',
      50: '#f2f2fa', // lightApplications
    },
    red: {
      500: '#fd595c', // failed50 | error
      450: '#ff6666',
      400: '#f67771',
      300: '#febdbe', // failed40
      200: '#fecdce', // failed20
      150: '#ffdede', // lightError
      100: '#ffe8e8', // failed10
      50: '#fff3f3', // lightSshKey
    },
    slate: {
      600: '#4a526a', // gray35
      450: '#72798f', // gray10
      400: '#abb4c5', // gray
      300: '#e3e8f9', // stroke | gray20
    },
    stone: {
      100: '#f6f6f6',
      50: '#edf2f3', // lightDaemon
    },
    transparent: 'transparent',
    white: '#ffffff',
    yellow: {
      300: '#fff793', // alert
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
 *
 * TODO: remove deprecated colors after migration to new pattern is over
 *
 * 1. Remove mapper colorToNewColor
 * 1. Remove tailwind prefix
 *
 * @see {@link https://devopness.atlassian.net/browse/DVN-12974 | DVN-12974}
 */
type Color = `tailwind.${keyof ColorMapper}` | keyof typeof colorToNewColor
/**
 * Type of a Font, managed through theme helper
 */
type Font = keyof typeof theme.fonts

/**
 * Maps of Color from DEPRECATED_COLOR to UPDATE_COLOR
 *
 * This object is being used to migrate all colors to
 * the updated format with minimal code changes
 *
 * @see {@link https://devopness.atlassian.net/browse/DVN-12974 | DVN-12974}
 */
const colorToNewColor = {
  'tailwind.blue.200': 'tailwind.purple.300',
  'tailwind.blue.150': 'tailwind.purple.275',
  'tailwind.blue.75': 'tailwind.purple.250',
  'tailwind.blue.70': 'tailwind.blue.50',
  'tailwind.blue.25': 'tailwind.gray.200',
  'tailwind.blue.15': 'tailwind.indigo.50',
  'tailwind.blue.10': 'tailwind.indigo.10',
  'tailwind.cyan.950': 'tailwind.cyan.800',
  'tailwind.cyan.450': 'tailwind.cyan.400',
  'tailwind.cyan.350': 'tailwind.cyan.300',
  'tailwind.cyan.10': 'tailwind.cyan.50',
  'tailwind.gray.450': 'tailwind.slate.450',
  'tailwind.gray.425': 'tailwind.gray.615',
  'tailwind.gray.375': 'tailwind.slate.400',
  'tailwind.gray.350': 'tailwind.gray.500',
  'tailwind.gray.250': 'tailwind.slate.300',
  'tailwind.gray.100': 'tailwind.stone.100',
  'tailwind.purple.500': 'tailwind.purple.800',
  'tailwind.yellow.700': 'tailwind.amber.800',
  'tailwind.yellow.600': 'tailwind.amber.500',
  'tailwind.yellow.400': 'tailwind.amber.400',
  'tailwind.yellow.300': 'tailwind.amber.300',
  'tailwind.yellow.250': 'tailwind.amber.200',
  'tailwind.yellow.200': 'tailwind.amber.150',
  'tailwind.yellow.150': 'tailwind.amber.100',
  'tailwind.yellow.125': 'tailwind.orange.100',
  'tailwind.yellow.100': 'tailwind.amber.10',
  'tailwind.yellow.50': 'tailwind.brown.50',
  primary: 'tailwind.purple.800',
  secondary: 'tailwind.blue.950',
  secondaryVariant: 'tailwind.gray.300',
  inputFontColor: 'tailwind.gray.400',
  lightPrimary: 'tailwind.purple.800',
  running: 'tailwind.orange.700',
  purple: 'tailwind.purple.800',
  success50: 'tailwind.green.600',
  success10: 'tailwind.green.100',
  progress50: 'tailwind.amber.400',
  progress40: 'tailwind.amber.200',
  progress10: 'tailwind.amber.50',
  failed50: 'tailwind.red.500',
  failed40: 'tailwind.red.300',
  failed10: 'tailwind.red.100',
  gray50: 'tailwind.gray.615',
  gray35: 'tailwind.slate.600',
  gray30: 'tailwind.gray.800',
  gray20: 'tailwind.slate.300',
  gray10: 'tailwind.slate.450',
  gray5: 'tailwind.gray.900',
  gray: 'tailwind.slate.400',
  grayBackground: 'tailwind.indigo.100',
  error: 'tailwind.red.500',
  lightError: 'tailwind.red.150',
  alert: 'tailwind.yellow.300',
  white: 'tailwind.white',
  stroke: 'tailwind.slate.300',
  modalHeader: 'tailwind.gray.200',
  background: 'tailwind.indigo.10',
  transparent: 'tailwind.transparent',
  lightEnvironment: 'tailwind.orange.50',
  lightTeams: 'tailwind.fuchsia.10',
  lightApplications: 'tailwind.purple.50',
  lightRoles: 'tailwind.cyan.200',
  loadingSkeleton: 'tailwind.purple.300',
} as const

/**
 * Removes tailwind prefix from string literal
 *
 * @see {@link https://devopness.atlassian.net/browse/DVN-12974 | DVN-12974}
 */
type RemoveTailwindPrefix<T extends string> = T extends `tailwind.${infer S}`
  ? S
  : T

/**
 * Returns hex value for Color
 *
 * @see {@link https://devopness.atlassian.net/browse/DVN-12974 | DVN-12974}
 */
type ColorOrUpdatedColor<TColor extends Color> =
  TColor extends keyof typeof colorToNewColor
    ? ColorMapper[RemoveTailwindPrefix<(typeof colorToNewColor)[TColor]>]
    : RemoveTailwindPrefix<TColor> extends keyof ColorMapper
      ? ColorMapper[RemoveTailwindPrefix<TColor>]
      : ColorMapper['purple.800']

/**
 * @returns typed getColor helper function
 */
const generateGetColor =
  (defaultColor: Color) =>
  <TColor extends Color>(key: TColor): ColorOrUpdatedColor<TColor> => {
    const tailwindPrefixedColorName = isObjectKeyValidator(colorToNewColor)(key)
      ? colorToNewColor[key]
      : key
    const colorName = tailwindPrefixedColorName.replace(
      'tailwind.',
      ''
    ) as RemoveTailwindPrefix<typeof tailwindPrefixedColorName>

    return get(
      theme,
      `colors.${colorName}`,
      defaultColor
    ) as unknown as ColorOrUpdatedColor<TColor>
  }

const getColor = generateGetColor('tailwind.purple.800')
const getBgColor = generateGetColor('tailwind.indigo.10')

const getCounterColor = (index: number) => {
  const colors = theme.counterColors
  return index + 1 <= colors.length
    ? colors[index]
    : colors[(index + 1) % colors.length]
}

const getPropsColor =
  (defaultColor: Color = 'tailwind.purple.800') =>
  ({ color = defaultColor }: { color?: Color }) =>
    getColor(color)

const getMiniCardBackground = (index: number) => {
  const bgColors = theme.miniCardBg
  return index + 1 <= bgColors.length
    ? bgColors[index]
    : bgColors[(index + 1) % bgColors.length]
}

const getPropsBackground =
  (defaultColor: Color = 'tailwind.indigo.10') =>
  ({ background = defaultColor }: { background?: Color }) =>
    getBgColor(background)

const getFont = <TFont extends Font = 'robotoMontserrat'>(
  font: TFont = 'robotoMontserrat' as TFont
): (typeof theme.fonts)[TFont] =>
  get(theme, `fonts.${font}`, 'fallback') as (typeof theme.fonts)[TFont]

/** @param opacity {number} Float (0-1) */
const getOpacity = (color: string, opacity: number) =>
  `${color}${(opacity * 255).toString(16)}`

/** Filter props used only on styles */
const propsFilter =
  (Component: typeof React.Component, propsList = []) =>
  (props: any) => <Component {...omit(props, propsList)} />

export default theme

export type { Color }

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

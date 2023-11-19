import React from 'react'

import { get, omit } from 'lodash'
import { css } from 'styled-components'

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

const mediaQueryUpTo = (breakpoint: string, styles: string) =>
  css`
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
    navigationHover: '#e6ecff',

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

    environment: '#FF8700',
    lightEnvironment: '#FFF6F0',
    teams: '#D000FF',
    lightTeams: '#FDF5FF',
    server: '#0496F5',
    lightServer: '#EBFAFB',
    daemon: '#537E8C',
    lightDaemon: '#EDF2F3',
    networkRule: '#F8BF4D',
    lightNetworkRule: '#FFF9F0',
    sshKey: '#F67771',
    lightSshKey: '#FFF3F3',
    cronJob: '#A39015',
    lightCronJob: '#F6F4E7',
    service: '#B5A7A2',
    lightService: '#FAF8F1',
    provider: '#786EFD',
    lightProvider: '#F5F6FF',
    applications: '#786efd',
    lightApplications: '#f2f2fa',
    lightRoles: '#e0f7fa',
    roles: '#00d7d7',
    network: '#02E0D1',
    lightNetwork: '#F6FFFE',
    subnet: '#02E0D1',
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
        600: '#016ee9',
        500: '#0496f5',
        400: '#96c7fe',
        300: '#b9daff',
        200: '#dfe4fd',
        100: '#dcecff',
        50: '#f5f6ff',
      },
      gray: {
        600: '#2e374e',
        500: '#4a526a',
        450: '#72798f',
        400: '#9196a4',
        350: '#B0B3BC',
        300: '#dfe4fd',
        250: '#e3e8f9',
        200: '#f5f6ff',
        100: '#f6f6f6',
        DEFAULT: '#abb4c5',
      },
      green: {
        600: '#0cd356',
        300: '#9eedbb',
        200: '#b6f2cc',
        100: '#edf9ee',
      },
      orange: {
        650: '#ff8700',
        400: '#fdba62',
      },
      purple: {
        500: '#786efd',
        100: '#F2F1FF',
      },
      red: {
        500: '#fd595c',
        400: '#f67771',
        300: '#febdbe',
        200: '#fecdce',
        100: '#ffe8e8',
        50: '#fff3f3',
      },
      transparent: 'transparent',
      white: '#ffffff',
      yellow: {
        600: '#fab01c',
        300: '#fdd88e',
        200: '#feebc6',
        100: '#fffcf5',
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

/**
 * Valid path for theme color object [1]
 *
 * [1] Expects format similar to colors configuration from TailwindCSS
 *
 * Examples:
 *
 * ThemeColor<{ red: 'red', green: { 50: 'light-green' }}>
 * // ^? 'red' | 'green.50'
 *
 * @see {@link https://github.com/tailwindlabs/tailwindcss/blob/91e91e067d581082d6672fe1cace61aadc892023/src/public/colors.js#L10-L28 TailwindCSS - colors.js}
 */
type ThemeColor<T extends object> = {
  [K in keyof T]: T[K] extends object
    ? K extends string | number
      ? `${K}.${ThemeColor<T[K]>}`
      : never
    : K extends symbol
    ? never
    : K
}[keyof T]
/**
 * Type of a Color, managed through theme helper
 */
type Color = ThemeColor<typeof theme.colors>
/**
 * Type of a Font, managed through theme helper
 */
type Font = keyof typeof theme.fonts

const getColor = (color: Color | Omit<string, Color>) =>
  get(theme, `colors.${color}`, theme.colors.primary)

const getBgColor = (color: Color | Omit<string, Color>) =>
  get(theme, `colors.${color}`, theme.colors.background)

const getCounterColor = (index: number) => {
  const colors = theme.counterColors
  return index + 1 <= colors.length
    ? colors[index]
    : colors[(index + 1) % colors.length]
}

const getPropsColor =
  (defaultColor: Color = 'primary') =>
  ({ color = defaultColor }: { color?: Color | Omit<string, Color> }) =>
    getColor(color)

const getMiniCardBackground = (index: number) => {
  const bgColors = theme.miniCardBg
  return index + 1 <= bgColors.length
    ? bgColors[index]
    : bgColors[(index + 1) % bgColors.length]
}

const getPropsBackground =
  (defaultColor: Color = 'background') =>
  ({
    background = defaultColor,
  }: {
    background?: Color | Omit<string, Color>
  }) =>
    getBgColor(background)

const getFont = (font: Font = 'robotoMontserrat') =>
  get(theme, `fonts.${font}`, 'fallback')

/** @param opacity {number} Float (0-1) */
const getOpacity = (color: string, opacity: number) =>
  `${color}${(opacity * 255).toString(16)}`

/** Filter props used only on styles */
const propsFilter =
  (Component: typeof React.Component, propsList = []) =>
  (props: any) =>
    <Component {...omit(props, propsList)} />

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

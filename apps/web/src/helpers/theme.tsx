'use client'

import type { Color } from '@devopness/ui-react'
import { getColor, getFont } from '@devopness/ui-react'

const backgroundColors = [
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
]

const getPropsColor =
  (defaultColor: Color = 'purple.800') =>
  ({ color = defaultColor }: { color?: Color }) =>
    getColor(color)

const getMiniCardBackground = (index: number) =>
  index + 1 <= backgroundColors.length
    ? backgroundColors[index]
    : backgroundColors[(index + 1) % backgroundColors.length]

const getPropsBackground =
  (defaultColor: Color = 'indigo.10') =>
  ({ background = defaultColor }: { background?: Color }) =>
    getColor(background)

export type { Color }

export {
  getColor,
  getFont,
  getMiniCardBackground,
  getPropsBackground,
  getPropsColor,
}

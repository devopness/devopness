import React, { useEffect, useState } from 'react'

// This importation path is a workaround on a problem addressed on this github issue:
// https://github.com/framer/motion/issues/1525
import { AnimatePresence } from 'framer-motion/dist/framer-motion'

import type { DropdownOption } from '../Dropdown'
import Crumb from './Crumb'
import type { ImageThemes } from './CrumbImage'
import CrumbImage from './CrumbImage'
import { Container, Crumbs, Border, LoadingLine, Background } from './styled'
import type { IconType } from 'src/helpers/iconLoader'
import type { getColor, getMiniCardBackground } from 'src/helpers/theme'

interface CrumbAvatar {
  /**
   * icon name
   */
  name?: IconType
  /**
   * Style background color
   */
  bgColor?:
    | ReturnType<typeof getMiniCardBackground>
    | ReturnType<typeof getColor>
  /**
   * Style text color
   */
  textColor?: string
  /**
   * Style icon size
   */
  iconSize?: number
}

interface CrumbProps {
  /**
   * Standard description
   */
  label: string
  /**
   * Crumb on click
   */
  onClick: Function
  /**
   * Crumb icon
   */
  icon?: CrumbAvatar
  /**
   * Crumb badge avatar with first letter of the crumb
   */
  badge?: CrumbAvatar
  /**
   * Listing of alternate paths
   */
  list: DropdownOption[]
}

interface RenderedCrumbProps extends CrumbProps {
  /**
   * Cascading effect animation queueing used to calculate the delay to trigger the enter animation
   */
  queue: number
  /**
   * Programmatically defined CSS zIndex
   */
  zIndex: number
}

interface BreadCrumbProps {
  /**
   * Listing of bread crumbs
   */
  navigateCrumbs: CrumbProps[]
  /**
   * Primary color:
   * changes the color of the edges
   */
  borderColor: string
  /**
   * Secondary color:
   * changes the background-color
   */
  backgroundColor: string
  /**
   * Enable/Disable animation hide and resize of image
   */
  animationHideAndResizeImage: boolean
  /**
   * Default themes.
   * options: 'purple'; 'dark';
   */
  theme: ImageThemes
  /**
   * Call method by clicking on the image crumb
   */
  imageOnClick(): void

  isLoading?: boolean
}

const handleCrumbList = (navigateCrumbs: RenderedCrumbProps[]) =>
  navigateCrumbs.map((crumb, index) => (
    <Crumb
      key={`crumb${index + 1}`}
      index={index + 1}
      totalCrumbs={navigateCrumbs.length + 1}
      crumbValue={crumb}
    />
  ))

const borderVariants = {
  hidden: { x: '-100%' },
  show: {
    x: '0%',
    transition: { type: 'spring', stiffness: 25, damping: 10 },
  },
  hide: {
    x: '100%',
    transition: { type: 'spring', stiffness: 90, damping: 20 },
  },
}

const backgroundVariants = {
  hidden: { x: '-100%' },
  show: {
    x: '0%',
    transition: { type: 'spring', stiffness: 30, delay: 0.1 },
  },
  hide: {
    opacity: 0,
    transition: { duration: 0.3 },
  },
}

const bottleLineVariants = {
  loading: {
    initial: { left: 0, width: '15%', transform: '0%' },
    animate: {
      translateX: [
        '-80%',
        '650%',
      ],
    },
  },
}

export function BreadCrumbs({
  navigateCrumbs,
  borderColor,
  backgroundColor,
  animationHideAndResizeImage,
  theme,
  isLoading = false,
  imageOnClick,
}: BreadCrumbProps) {
  const [
    renderedNavigateCrumbs,
    setRenderedNavigateCrumbs,
  ] = useState([] as RenderedCrumbProps[])

  useEffect(() => {
    if (navigateCrumbs.length === renderedNavigateCrumbs.length) {
      const crumbs = navigateCrumbs.map((crumb, index) => ({
        ...crumb,
        queue: 0,
        zIndex: renderedNavigateCrumbs[index].zIndex,
      }))

      setRenderedNavigateCrumbs(crumbs)
    } else if (navigateCrumbs.length < renderedNavigateCrumbs.length) {
      const crumbs = navigateCrumbs.map((crumb, index) => ({
        ...crumb,
        queue: 0,
        zIndex: renderedNavigateCrumbs.length - index,
      }))

      setRenderedNavigateCrumbs(crumbs)
    } else if (navigateCrumbs.length > renderedNavigateCrumbs.length) {
      const diff = navigateCrumbs.length - renderedNavigateCrumbs.length
      const crumbs = navigateCrumbs.map((crumb, index) => ({
        ...crumb,
        queue: Math.max(index + diff - navigateCrumbs.length, 0),
        zIndex: navigateCrumbs.length - index,
      }))

      setRenderedNavigateCrumbs(crumbs)
    }
  }, [
    navigateCrumbs,
  ])

  return (
    <>
      <Container>
        <AnimatePresence>
          <Background
            key={backgroundColor}
            color={backgroundColor}
            variants={backgroundVariants}
            initial="hidden"
            animate="show"
            exit="hide"
          />
        </AnimatePresence>

        <Crumbs
          id="container-breadcrumb"
          className="container-breadcrumb"
          backgroundColor={backgroundColor}
        >
          <CrumbImage
            key="crumbDefault"
            imageOnClick={imageOnClick}
            animationHideAndResizeImage={animationHideAndResizeImage}
            theme={theme}
          />
          <AnimatePresence>
            {handleCrumbList(renderedNavigateCrumbs)}
          </AnimatePresence>
        </Crumbs>

        <AnimatePresence>
          <Border
            isLoading={isLoading}
            key={borderColor}
            color={borderColor}
            variants={borderVariants}
            initial="hidden"
            animate="show"
            exit="hide"
          />
        </AnimatePresence>
        <AnimatePresence>
          <LoadingLine
            isLoading={isLoading}
            key={borderColor}
            color={borderColor}
            initial={bottleLineVariants.loading.initial}
            animate={bottleLineVariants.loading.animate}
            transition={{
              type: 'spring',
              repeatType: 'reverse',
              repeat: Infinity,
            }}
          />
        </AnimatePresence>
      </Container>

      <svg
        width="0"
        height="0"
        style={{ display: 'inherit' }}
      >
        <defs>
          <clipPath
            id="crumb-image-clip"
            clipPathUnits="objectBoundingBox"
          >
            <path d="M 0 0 L 0 1 L 0.79 1 Q 0.82 1 0.84 0.94 L 0.96 0.6 Q 1 0.5 0.96 0.4 L 0.84 0.06 Q 0.82 0 0.79 0 Z" />
          </clipPath>
        </defs>
      </svg>
    </>
  )
}

export type { CrumbAvatar, CrumbProps, RenderedCrumbProps, BreadCrumbProps }
export default BreadCrumbs

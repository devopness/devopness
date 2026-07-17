import { useEffect, useMemo, useState } from 'react'
import type { DropdownOption } from '@devopness/ui-react'
import { useMediaQuery } from '@mui/material'
import type { Variants } from 'framer-motion'
import { AnimatePresence } from 'framer-motion'

import Crumb from './Crumb'
import type { ImageThemes } from './CrumbImage'
import CrumbImage from './CrumbImage'
import { Background, Border, Container, Crumbs, LoadingLine } from './styled'

interface BreadCrumbOption extends DropdownOption {
  /**
   * List of alternative options for dropdown in breadcrumb
   */
  list: DropdownOption[]
  /**
   * Click handler for breadcrumb item
   */
  onClick: () => void | Promise<void>
  navigationPath?: string
}

interface RenderedCrumbProps extends BreadCrumbOption {
  /**
   * Animation queue delay used to stagger entry animations
   */
  queue: number
  /**
   * Programmatically assigned z-index for layering crumbs
   */
  zIndex: number
}

interface BreadCrumbProps {
  /**
   * Array of breadcrumb items without animation/zIndex props
   */
  navigateCrumbs: Omit<BreadCrumbOption, 'queue' | 'zIndex'>[]
  /**
   * Background color of the breadcrumb container
   */
  backgroundColor: string
  /**
   * Enable/disable animation for hiding and resizing the image
   */
  animationHideAndResizeImage: boolean
  /**
   * Theme used for the breadcrumb image (e.g. 'purple', 'dark')
   */
  theme: ImageThemes
  /**
   * Handler invoked on clicking the breadcrumb image
   */
  imageOnClick(): void
  /**
   * Loading state flag to show loading animation
   */
  isLoading?: boolean
  /**
   * When false, hides the Devopness logo crumb (e.g. org routes where sidebar owns branding).
   * @default true
   */
  showLogoCrumb?: boolean
  /**
   * When true, logo sits in the column immediately left (desktop top bar).
   * @default false
   */
  hasAdjacentBrand?: boolean
}

const handleCrumbList = (
  crumbs: RenderedCrumbProps[],
  showLogoCrumb: boolean,
  hasAdjacentBrand: boolean
) =>
  crumbs.map((crumb, index) => (
    <Crumb
      key={`crumb${index + 1}`}
      index={index + 1}
      totalCrumbs={showLogoCrumb ? crumbs.length + 1 : crumbs.length}
      isLeadingWithoutLogo={(!showLogoCrumb || hasAdjacentBrand) && index === 0}
      crumbValue={crumb}
    />
  ))

const borderVariants: Variants = {
  hidden: {
    x: '-100%',
  },
  show: {
    x: '0%',
    transition: {
      type: 'spring',
      stiffness: 25,
      damping: 10,
    },
  },
  hide: {
    x: '100%',
    transition: {
      type: 'spring',
      stiffness: 90,
      damping: 20,
    },
  },
}

const backgroundVariants: Variants = {
  hidden: {
    x: '-100%',
  },
  show: {
    x: '0%',
    transition: {
      type: 'spring',
      stiffness: 30,
      delay: 0.1,
    },
  },
  hide: {
    opacity: 0,
    transition: {
      duration: 0.3,
    },
  },
}

const bottleLineVariants = {
  loading: {
    initial: {
      left: 0,
      width: '15%',
      transform: '0%',
    },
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
  backgroundColor,
  animationHideAndResizeImage,
  theme,
  isLoading = false,
  imageOnClick,
  showLogoCrumb = true,
  hasAdjacentBrand = false,
}: BreadCrumbProps) {
  const [
    renderedNavigateCrumbs,
    setRenderedNavigateCrumbs,
  ] = useState<RenderedCrumbProps[]>([])

  // Below 900px there isn't room for 3+ crumbs without clipping the newest
  // one, so only the last two are kept — same array the crumbs would shrink
  // to on real navigation, so it reuses the exit animation below instead of
  // a separate CSS-only mechanism (which couldn't close an open crumb
  // dropdown when the anchor left the layout).
  const isNarrow = useMediaQuery('(max-width: 900px)')
  const visibleCrumbs = useMemo(
    () =>
      isNarrow && navigateCrumbs.length > 2
        ? navigateCrumbs.slice(-2)
        : navigateCrumbs,
    [
      isNarrow,
      navigateCrumbs,
    ]
  )

  useEffect(() => {
    if (visibleCrumbs.length === renderedNavigateCrumbs.length) {
      const crumbs = visibleCrumbs.map((crumb, index) => ({
        ...crumb,
        queue: 0,
        zIndex: renderedNavigateCrumbs[index]?.zIndex ?? 1,
      }))
      setRenderedNavigateCrumbs(crumbs)
    } else if (visibleCrumbs.length < renderedNavigateCrumbs.length) {
      const crumbs = visibleCrumbs.map((crumb, index) => ({
        ...crumb,
        queue: 0,
        zIndex: renderedNavigateCrumbs.length - index,
      }))
      setRenderedNavigateCrumbs(crumbs)
    } else if (visibleCrumbs.length > renderedNavigateCrumbs.length) {
      const diff = visibleCrumbs.length - renderedNavigateCrumbs.length
      const crumbs = visibleCrumbs.map((crumb, index) => ({
        ...crumb,
        queue: Math.max(index + diff - visibleCrumbs.length, 0),
        zIndex: visibleCrumbs.length - index,
      }))
      setRenderedNavigateCrumbs(crumbs)
    }
  }, [
    visibleCrumbs,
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
          $backgroundColor={backgroundColor}
          $hasLogoCrumb={showLogoCrumb}
          $hasAdjacentBrand={hasAdjacentBrand}
        >
          {showLogoCrumb && (
            <CrumbImage
              key="crumbDefault"
              imageOnClick={imageOnClick}
              animationHideAndResizeImage={animationHideAndResizeImage}
              theme={theme}
            />
          )}
          <AnimatePresence>
            {handleCrumbList(
              renderedNavigateCrumbs,
              showLogoCrumb,
              hasAdjacentBrand
            )}
          </AnimatePresence>
        </Crumbs>

        <AnimatePresence>
          <Border
            isLoading={isLoading}
            variants={borderVariants}
            initial="hidden"
            animate="show"
            exit="hide"
          />
        </AnimatePresence>
        <AnimatePresence>
          <LoadingLine
            isLoading={isLoading}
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
        style={{
          display: 'inherit',
        }}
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

export type { BreadCrumbOption, BreadCrumbProps, RenderedCrumbProps }
export default BreadCrumbs

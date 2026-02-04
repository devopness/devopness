'use client'

import { memo, useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import type { DropdownOption } from '@devopness/ui-react'
import { ArrowHead, Dropdown, Tooltip } from '@devopness/ui-react'
import type { Variants } from 'framer-motion'
import { AnimatePresence, motion, useIsPresent } from 'framer-motion'
import type { InjectedProps as PopupStateProps } from 'material-ui-popup-state'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'

import type { RenderedCrumbProps } from '..'
import {
  Container,
  ContentBadge,
  ContentIconArrow,
  NodeContent,
  NodeContentContainer,
  Text,
  Wrapper,
} from './styled'

interface CrumbProps {
  /**
   * Total number of crumbs
   */
  totalCrumbs: number
  /**
   * Index of this crumb
   */
  index: number
  /**
   * Current crumb data, includes label, icon, list, etc
   */
  crumbValue: RenderedCrumbProps
}

const DROPDOWN_ICON_SIZE = 24

function CrumbContent({ totalCrumbs, index, crumbValue }: CrumbProps) {
  const [
    crumb,
    setCrumb,
  ] = useState<DropdownOption>()
  const [
    isOpenedDropdown,
    setIsOpenedDropdown,
  ] = useState<boolean>(false)
  const isPresent = useIsPresent()
  const routerNavigation = useRouter().push

  const handleClick = () => {
    if (!!crumbValue?.usingNextJS && !!crumbValue?.navigationPath) {
      routerNavigation(crumbValue.navigationPath)
      return
    }

    crumbValue.onClick()
  }

  const handleGetPopupState = (popupState: PopupStateProps) => {
    // Defer updating local state to avoid calling setState while a child
    // component is rendering (some dropdown implementations call onToggle
    // synchronously during render). Deferring to the next tick prevents
    // the "Cannot update a component while rendering a different component"
    // React error.
    setTimeout(() => {
      setIsOpenedDropdown(popupState.isOpen)
    }, 0)
  }

  const handleCrumbClicked = useCallback((crumbClicked: DropdownOption) => {
    setCrumb(crumbClicked)
  }, [])

  useEffect(() => {
    // Only update local state when the incoming crumbValue actually differs
    // from the current `crumb` to avoid triggering unnecessary renders
    // and potential infinite update loops when browser navigation occurs.
    const isPathLabelDifferent =
      !crumb ||
      crumb.label !== crumbValue.label ||
      // compare value if present on the option
      // DropdownOption has unknown structure for value
      (crumb as any).value !== (crumbValue as any).value

    if (isPathLabelDifferent) setCrumb(crumbValue)

    return () => {}
  }, [
    crumbValue,
    crumb,
  ])

  const containerAnimationVariants: Variants = {
    hidden: {
      scale: 0.5,
      x: `-${(index + 1) * 100}%`,
      originX: 0,
      originY: '50%',
    },
    show: {
      scale: 1,
      x: '0%',
      transition: {
        scale: {
          delay: 0.15 * crumbValue.queue + 0.1 * (index - 1),
        },
        type: 'spring',
        stiffness: 250,
        damping: 22,
        delay: 0.15 * crumbValue.queue,
      },
    },
    hide: {
      scale: 0.5,
      x: `-${(index + 1) * 100}%`,
      transition: {
        type: 'spring',
        stiffness: 25,
        delay: 0.3 + 0.1 * (totalCrumbs - index - 1),
      },
    },
  }

  const animationHide = {
    opacity: 0,
    transition: {
      duration: 0.3,
      delay: 0.2 * (totalCrumbs - index - 1),
    },
  }

  const contentAnimation = isPresent ? 'show' : animationHide

  const contentIconAnimationVariants: Variants = {
    hidden: {
      opacity: 0,
    },
    show: {
      opacity: 1,
      transition: {
        delay: 0.25 + 0.12 * crumbValue.queue,
      },
    },
    hide: {
      opacity: 0,
      transition: {
        duration: 0.3,
      },
    },
  }

  const contentLabelAnimationVariants: Variants = {
    hidden: {
      opacity: 0,
    },
    show: {
      opacity: 1,
      transition: {
        delay: 0.45 + 0.12 * crumbValue.queue,
      },
    },
    hide: {
      opacity: 0,
      transition: {
        duration: 0.3,
      },
    },
  }

  const tooltipLabel = [
    (label: string) =>
      `${label === 'Projects' ? 'All projects' : `Project owner: ${label}`}`,
    (label: string) => `Project: ${label}`,
    (label: string) => {
      switch (label) {
        case 'Environments':
          return 'Project: All environments'
        case 'Teams':
          return 'Project: All teams'
        case 'Roles':
          return 'Project: All roles'
        default:
          return `Project environment: ${label}`
      }
    },
    (label: string) => `Environment resource: ${label || 'All environments'}`,
  ]

  const getTooltipTitle = tooltipLabel[index - 1]

  return (
    <Container
      $last={totalCrumbs === index + 1 && isPresent}
      $zIndex={crumbValue.zIndex}
      id="container-crumb"
      className="container-crumb"
      as={motion.article}
      variants={containerAnimationVariants}
      initial="hidden"
      animate="show"
      exit="hide"
    >
      <Wrapper>
        <NodeContentContainer>
          <Tooltip
            title={getTooltipTitle && getTooltipTitle(crumb?.label || '')}
          >
            <NodeContent
              id="node-content"
              className="node-content"
              order={index}
              key={index + (crumb?.label || '')}
              $zIndex={totalCrumbs - index}
              onClick={handleClick}
            >
              <AnimatePresence>
                <motion.div
                  style={{
                    opacity: 0,
                  }}
                  variants={contentIconAnimationVariants}
                  initial="hidden"
                  animate={contentAnimation}
                  exit="hide"
                >
                  {crumb?.badge && !crumb.badge.icon && (
                    <ContentBadge
                      id="content-badge"
                      className="content-badge"
                      $badgeBgColor={
                        crumb.badge.backgroundColor ?? 'transparent'
                      }
                      $badgeColor={crumb.badge.color ?? 'inherit'}
                    >
                      {crumb?.label?.[0] ?? null}
                    </ContentBadge>
                  )}

                  {crumb?.badge?.icon && (
                    <ContentBadge
                      id="content-icon"
                      className="content-icon"
                      $badgeBgColor={
                        crumb.badge.backgroundColor ?? 'transparent'
                      }
                    >
                      {iconLoader(crumb.badge.name, crumb.badge.size || 14)}
                    </ContentBadge>
                  )}
                </motion.div>
              </AnimatePresence>
              <AnimatePresence>
                <motion.div
                  style={{
                    opacity: 0,
                  }}
                  variants={contentLabelAnimationVariants}
                  initial="hidden"
                  animate={contentAnimation}
                  exit="hide"
                >
                  {crumb?.label && (
                    <Text
                      id="content-text"
                      className="content-text"
                    >
                      {crumb.label}
                    </Text>
                  )}
                </motion.div>
              </AnimatePresence>
            </NodeContent>
          </Tooltip>
          {crumbValue.list?.length > 0 && (
            <ContentIconArrow
              id="content-icon-arrow"
              className="content-icon-arrow"
              $zIndex={totalCrumbs - index}
            >
              <Dropdown
                id="default-dropdown"
                options={crumbValue.list}
                anchorType="content"
                content={
                  <span>
                    {iconLoader(
                      isOpenedDropdown ? 'arrowUp' : 'arrowDown',
                      DROPDOWN_ICON_SIZE
                    )}
                  </span>
                }
                onToggle={handleGetPopupState}
                onSelect={handleCrumbClicked}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'left',
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'left',
                }}
              />
            </ContentIconArrow>
          )}
        </NodeContentContainer>

        {/**
         * Arrow separator between breadcrumbs with click handler
         *
         * The div is necessary to apply styles to the arrow head
         * @see {@link src/components/BreadCrumbs/Crumb/styled.ts}
         */}
        <div
          className="arrow-head"
          style={{
            display: 'contents',
          }}
        >
          <ArrowHead
            onClick={handleClick}
            fill="white"
            stroke={getColor('slate.300')}
          />
        </div>
      </Wrapper>
    </Container>
  )
}

export default memo(CrumbContent)

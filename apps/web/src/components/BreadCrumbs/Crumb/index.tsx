import React, { memo, useCallback, useEffect, useState } from 'react'

// This importation path is a workaround on a problem addressed on this github issue:
// https://github.com/framer/motion/issues/1525
import {
  motion,
  AnimatePresence,
  useIsPresent,
} from 'framer-motion/dist/framer-motion'
import { InjectedProps as PopupStateProps } from 'material-ui-popup-state'

import { RenderedCrumbProps } from '../index'
import {
  Container,
  NodeContent,
  NodeContentContainer,
  ContentBadge,
  Text,
  ContentIconArrow,
  Wrapper,
} from './styled'
import Dropdown, { Variation, DropdownOption } from 'src/components/Dropdown'
import ArrowFletching from 'src/components/Shared/Arrow/Fletching'
import ArrowHead from 'src/components/Shared/Arrow/Head'
import Tooltip from 'src/components/Tooltip'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'

interface Crumb {
  /**
   * Size crumbs
   */
  totalCrumbs: number
  /**
   * Index crumb
   */
  index: number
  /**
   * current crumb
   */
  crumbValue: RenderedCrumbProps
}

const CrumbContent = ({ totalCrumbs, index, crumbValue }: Crumb) => {
  const [crumb, setCrumb] = useState<DropdownOption | RenderedCrumbProps>()
  const [isOpenedDropdown, setIsOpenedDropdown] = useState<boolean>(false)
  const [isTooltipOpen, setIsTooltipOpen] = useState(false)
  const isPresent = useIsPresent()

  const handleClick = () => {
    crumbValue.onClick()
  }

  const handleGetPopupState = (popupState: PopupStateProps) => {
    setIsOpenedDropdown(popupState.isOpen)
  }

  const handleCrumbClicked = useCallback(
    (crumbClicked: DropdownOption) => {
      setCrumb(crumbClicked)
    },
    [crumb]
  )

  useEffect(() => {
    setCrumb(crumbValue)
  }, [crumbValue])

  const containerAnimationVariants = {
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
      } as any,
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

  const contentIconAnimationVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { delay: 0.25 + 0.12 * crumbValue.queue },
    },
    hide: {
      opacity: 0,
      transition: {
        duration: 0.3,
      },
    },
  }

  const contentLabelAnimationVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { delay: 0.45 + 0.12 * crumbValue.queue },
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
      last={totalCrumbs === index + 1 && isPresent}
      zIndex={crumbValue.zIndex}
      id="container-crumb"
      className="container-crumb"
      as={motion.article}
      variants={containerAnimationVariants}
      initial="hidden"
      animate="show"
      exit="hide"
    >
      <Tooltip
        open={isTooltipOpen}
        disableHoverListener
        title={getTooltipTitle && getTooltipTitle(crumb?.label as string)}
        onMouseEnter={() => setIsTooltipOpen(true)}
        onMouseLeave={() => setIsTooltipOpen(false)}
        onMouseDown={() => setIsTooltipOpen(false)}
      >
        <Wrapper>
          <ArrowFletching
            onClick={handleClick}
            fill="white"
            stroke={getColor('stroke')}
          />
          <NodeContentContainer>
            <NodeContent
              id="node-content"
              className="node-content"
              order={index}
              key={index + (crumb?.label || '')}
              zIndex={totalCrumbs - index}
              onClick={handleClick}
            >
              <AnimatePresence>
                <motion.div
                  style={{ opacity: 0 }}
                  variants={contentIconAnimationVariants}
                  initial="hidden"
                  animate={contentAnimation}
                  exit="hide"
                >
                  {crumb?.badge?.bgColor && (
                    <ContentBadge
                      id="content-badge"
                      className="content-badge"
                      badgeBgColor={crumb?.badge?.bgColor}
                      badgeColor={crumb?.badge?.textColor}
                    >
                      {crumb?.label ? crumb?.label[0] : null}
                    </ContentBadge>
                  )}
                  {crumb?.icon?.bgColor && crumb.icon?.name && (
                    <ContentBadge
                      id="content-icon"
                      className="content-icon"
                      badgeBgColor={crumb.icon?.bgColor}
                    >
                      {iconLoader(crumb.icon.name, 14)}
                    </ContentBadge>
                  )}
                </motion.div>
              </AnimatePresence>
              <AnimatePresence>
                <motion.div
                  style={{ opacity: 0 }}
                  variants={contentLabelAnimationVariants}
                  initial="hidden"
                  animate={contentAnimation}
                  exit="hide"
                >
                  {crumb?.label && (
                    <Text id="content-text" className="content-text">
                      {crumb.label}
                    </Text>
                  )}
                </motion.div>
              </AnimatePresence>
            </NodeContent>
            {crumbValue.list.length > 0 && (
              <ContentIconArrow
                id="content-icon-arrow"
                className="content-icon-arrow"
                zIndex={totalCrumbs - index}
              >
                <Dropdown
                  id="default-dropdown"
                  items={crumbValue.list}
                  variation={Variation.ClickableContainer}
                  buttonProps={{ revertOrientation: true }}
                  handleGetPopupState={handleGetPopupState}
                  handleOptionClicked={handleCrumbClicked}
                  content={
                    <span>
                      {isOpenedDropdown
                        ? iconLoader('upArrow', 15)
                        : iconLoader('downArrow', 15)}
                    </span>
                  }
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
          <ArrowHead
            onClick={handleClick}
            fill="white"
            stroke={getColor('stroke')}
          />
        </Wrapper>
      </Tooltip>
    </Container>
  )
}

export default memo(CrumbContent)

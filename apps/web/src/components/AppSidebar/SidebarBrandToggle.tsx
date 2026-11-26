import { useEffect, useRef } from 'react'
import { ArrowHead, Tooltip } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { shouldShowSidebarBrandWordmark } from 'src/constants/sidebar'
import { useSidebar } from 'src/context/sidebar.context'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import styled from 'styled-components'

import { BrandCrumbLogo, BrandCrumbWordmark } from './styled'

const BRAND_LAYOUT_ID = 'devopness-sidebar-brand'
const SYMBOL_SRC = getImageAssetURLFor('logo-symbol-devopness.svg')
const WORDMARK_SRC = getImageAssetURLFor('logo-devopness-primary.svg')
const DEVOPNESS_WEB_APP_HOMEPAGE = import.meta.env
  .VITE_DEVOPNESS_WEB_APP_HOMEPAGE

const brandTransition = {
  type: 'spring' as const,
  stiffness: 400,
  damping: 35,
}

const Container = styled.article`
  display: flex;
  height: 100%;
  z-index: 10;
  position: relative;
  cursor: pointer;

  &:hover svg {
    fill: ${getColor('indigo.10')};
  }
`

export const NodeContent = styled.div`
  display: flex;
  align-items: center;
  width: max-content;
  height: 65px;
  background-color: white;

  ${Container}:hover & {
    background-color: ${getColor('indigo.10')};
  }
`

const BrandCrumbButton = styled(Container).attrs({ as: 'button' })`
  display: flex;
  align-items: stretch;
  width: 100%;
  min-width: 0;
  height: 100%;
  border: none;
  padding: 0;
  background: transparent;
  cursor: pointer;
  text-align: left;
  overflow: visible;
  flex-shrink: 0;

  &:focus-visible {
    outline: 2px solid ${getColor('blue.500')};
    outline-offset: 2px;
  }
`

const BrandNodeContent = styled(NodeContent)<{ $compact?: boolean }>`
  flex: ${({ $compact }) => ($compact ? '0 0 auto' : '1')};
  min-width: ${({ $compact }) => ($compact ? 'auto' : '0')};
  width: auto;
  justify-content: flex-start;
  overflow: ${({ $compact }) => ($compact ? 'visible' : 'hidden')};
`

function SidebarBrandToggle({
  enableSidebarToggle = true,
}: {
  enableSidebarToggle?: boolean
}) {
  const navigate = useNavigate()
  const { isCollapsed, isDesktop, isResizing, sidebarWidth, toggleCollapsed } =
    useSidebar()
  const wasCollapsedRef = useRef(isCollapsed)
  const isCollapsing = wasCollapsedRef.current === false && isCollapsed
  const showWordmark = enableSidebarToggle
    ? shouldShowSidebarBrandWordmark(sidebarWidth)
    : true
  const showSymbol = !showWordmark
  const useBrandLayoutAnimation = !isResizing && !isCollapsing

  useEffect(() => {
    wasCollapsedRef.current = isCollapsed
  }, [isCollapsed])

  if (!isDesktop) return null

  const shortcutHint = navigator.platform.includes('Mac') ? '⌘B' : 'Ctrl+B'
  const actionLabel = isCollapsed ? 'Expand' : 'Collapse'

  const handleClick = () => {
    if (enableSidebarToggle) {
      toggleCollapsed('button')
      return
    }

    navigate({ to: DEVOPNESS_WEB_APP_HOMEPAGE })
  }

  const tooltipTitle = enableSidebarToggle
    ? `${actionLabel} sidebar (${shortcutHint})`
    : 'Go to organization home'

  return (
    <Tooltip
      title={tooltipTitle}
      placement="right"
    >
      <BrandCrumbButton
        type="button"
        aria-label={
          enableSidebarToggle
            ? `${actionLabel} sidebar`
            : 'Go to organization home'
        }
        aria-expanded={enableSidebarToggle ? !isCollapsed : undefined}
        onClick={handleClick}
      >
        <BrandNodeContent $compact={showSymbol}>
          {showSymbol ? (
            useBrandLayoutAnimation ? (
              <BrandCrumbLogo
                as={motion.img}
                layoutId={BRAND_LAYOUT_ID}
                src={SYMBOL_SRC}
                alt="Devopness"
                transition={brandTransition}
                $collapsed
              />
            ) : (
              <BrandCrumbLogo
                src={SYMBOL_SRC}
                alt="Devopness"
                $collapsed
              />
            )
          ) : useBrandLayoutAnimation ? (
            <BrandCrumbWordmark
              as={motion.img}
              layoutId={BRAND_LAYOUT_ID}
              src={WORDMARK_SRC}
              alt="Devopness"
              transition={brandTransition}
            />
          ) : (
            <BrandCrumbWordmark
              src={WORDMARK_SRC}
              alt="Devopness"
            />
          )}
        </BrandNodeContent>
        {enableSidebarToggle && (
          <ArrowHead
            fill="white"
            stroke={getColor('slate.300')}
          />
        )}
      </BrandCrumbButton>
    </Tooltip>
  )
}

export default SidebarBrandToggle

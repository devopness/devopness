import { motion } from 'framer-motion'
import styled from 'styled-components'

export const Container = styled.div`
  display: none;
  position: relative;
  overflow: hidden;

  @media (min-width: 600px) {
    display: block;
  }
`

interface CrumbsProps {
  // transient prop to avoid forwarding to DOM
  $backgroundColor?: string
  $hasLogoCrumb?: boolean
  $hasAdjacentBrand?: boolean
}

export const Crumbs = styled.div<CrumbsProps>`
  display: flex;
  max-width: 100%;
  min-width: 0;
  height: 65px;
  position: relative;
  padding-left: ${({ $hasLogoCrumb = true, $hasAdjacentBrand = false }) =>
    $hasLogoCrumb || $hasAdjacentBrand ? 0 : '16px'};
`

interface BorderProps {
  isLoading: boolean
}

export const Border = styled(motion.div)<BorderProps>`
  position: absolute;
  top: calc(100% - 1px);
  height: 1px;
  width: ${({ isLoading }) => !isLoading && '100%'};
`
interface LoadingLineProps {
  isLoading: boolean
}

export const LoadingLine = styled(motion.div)<LoadingLineProps>`
  position: absolute;
  display: ${({ isLoading }) => !isLoading && 'none'};
  top: calc(100% - 2px);
  height: 2px;
  z-index: 10;
  width: ${(props) => !props.isLoading && '100%'};
`

interface BackgroundProps {
  color: string
}

export const Background = styled(motion.div)<BackgroundProps>`
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  background-color: ${(props) => props.color};

  &:after {
    position: absolute;
    right: -23px;
    top: 9px;
    content: '';
    width: 46px;
    height: 46px;
    background-color: ${(props) => props.color};
    transition: background-color 0.5s;
    border-radius: 0px 10px 0px 0px;
    transform-origin: 50% 50%;
    transform: rotate(45deg);
  }
`

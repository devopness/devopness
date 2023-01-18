import styled from 'styled-components'
// This importation path is a workaround on a problem addressed on this github issue:
// https://github.com/framer/motion/issues/1525
import { motion } from 'framer-motion/dist/framer-motion'

import { getColor } from 'src/helpers/theme'

export const Container = styled.div`
  position: relative;
  overflow: hidden;
`

interface CrumbsProps {
  backgroundColor: string
}

export const Crumbs = styled.div<CrumbsProps>`
  display: flex;
  max-width: 100%;
  height: 65px;
  border: 1px solid ${getColor('stroke')};
  position: relative;
`

interface BorderProps {
  color: string
  isLoading: boolean
}

export const Border = styled(motion.div)<BorderProps>`
  position: absolute;
  top: calc(100% - 1px);
  height: 1px;
  width: ${({ isLoading }) => !isLoading && '100%'};
  background-color: ${({ color }) => color};
`
interface LoadingLineProps {
  color: string
  isLoading: boolean
}

export const LoadingLine = styled(motion.div)<LoadingLineProps>`
  position: absolute;
  display: ${({ isLoading }) => !isLoading && 'none'};
  top: calc(100% - 2px);
  height: 2px;
  z-index: 10;
  width: ${(props) => !props.isLoading && '100%'};
  background-color: ${(props) => props.color};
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

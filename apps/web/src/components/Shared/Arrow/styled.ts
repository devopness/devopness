import styled from 'styled-components'

interface ArrowShapeProps {
  fill: string
  stroke: string
}

export const Container = styled.div`
  width: 30px;
  height: 100%;
  overflow: hidden;
  position: relative;
  left: -1px;
`

export const ArrowShape = styled.svg.attrs({
  viewBox: '0 0 1 1',
  preserveAspectRatio: 'none',
} as any)<ArrowShapeProps>`
  height: calc(100% + 2px);
  width: calc(100% + 2px);
  stroke-width: 0.018;
  position: relative;
  top: -1px;
  left: -1px;
  fill: ${({ fill }) => fill};
  stroke: ${({ stroke }) => stroke};
`

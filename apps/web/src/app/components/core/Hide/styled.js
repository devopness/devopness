import styled from 'styled-components'
import { getColor } from 'src/helpers/theme'

export const Content = styled.div`
  position: relative;
  height: 720px;
  width: 1280px;
  z-index: 999;
`

export const Container = styled.div`
  display: ${({ open }) => (open ? 'grid' : 'none')};
  grid-template-rows: 0px 1fr;
  border-radius: 20px;
  position: absolute;
  z-index: 999;
  top: 0px;
  right: 50%;
  height: 720px;
  width: 1280px;
  transform: translateX(50%);
  box-shadow: 0 19px 38px rgba(0, 0, 0, 0.3), 0 15px 12px rgba(0, 0, 0, 0.22);

  video {
    border-radius: 20px;
  }
`
export const CloseContainer = styled.div`
  position: absolute;
  z-index: 999;
  right: 20px;
  top: 20px;
  cursor: pointer;
  svg {
    color: ${getColor('tailwind.black')};
  }
`

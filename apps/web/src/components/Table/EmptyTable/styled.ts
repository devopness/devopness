import styled from 'styled-components'
import { getColor } from '../../../helpers/theme'

interface EmptyTableWrapperProps {
  smallContainer?: boolean;
}

interface EmptyTableImageProps {
  smallContainer?: boolean;
}

interface EmptyTableLessImageProps {
  smallContainer?: boolean;
}

export const EmptyTableWrapper = styled.div<EmptyTableWrapperProps>`
  display: flex;
  align-items: center;
  flex-direction: column;
  width: 100%;
  padding-top: ${(props) => props.smallContainer ? 42 : 63}px;
  font-family: 'Roboto', sans-serif;
  font-size: 14px;
`

export const EmptyTableImage = styled.img<EmptyTableImageProps>`
  width: ${(props) => props.smallContainer ? '72' : '170'}px;
  height: ${(props) => props.smallContainer ? '72' : '170'}px;
  margin-bottom: ${(props) => props.smallContainer ? '22' : '40'}px;
  object-fit: cover;
`

export const EmptyTableLessImage = styled.div<EmptyTableLessImageProps>`
  width: ${(props) => props.smallContainer ? '72' : '170'}px;
  height: ${(props) => props.smallContainer ? '72' : '170'}px;
  margin-bottom: ${(props) => props.smallContainer ? '22' : '40'}px;
  background-color: ${getColor('primary')};
`

export const EmptyTableText = styled.div`
  width: 330px;
  text-align: center;
`

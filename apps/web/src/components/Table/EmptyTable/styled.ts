import styled from 'styled-components'
import { getColor } from '../../../helpers/theme'

interface EmptyTableProps {
  smallContainer?: boolean
}

export const EmptyTableWrapper = styled.div<EmptyTableProps>`
  display: flex;
  align-items: center;
  flex-direction: column;
  row-gap: ${({ smallContainer }) => (smallContainer ? 22 : 40)}px;
  width: 100%;
  padding-top: ${({ smallContainer }) => (smallContainer ? 42 : 63)}px;
  font-family: 'Roboto', sans-serif;
  font-size: 14px;
`

export const EmptyTableImage = styled.img<EmptyTableProps>`
  width: ${({ smallContainer }) => (smallContainer ? 72 : 170)}px;
  height: ${({ smallContainer }) => (smallContainer ? 72 : 170)}px;
  margin-bottom: ${({ smallContainer }) => (smallContainer ? 22 : 40)}px;
  border-radius: 5px;
  object-fit: cover;
`

export const EmptyBox = styled.div<EmptyTableProps>`
  width: ${({ smallContainer }) => (smallContainer ? 72 : 170)}px;
  height: ${({ smallContainer }) => (smallContainer ? 72 : 170)}px;
  background-color: ${getColor('primary')};
  border-radius: 5px;
  -moz-box-shadow: inset 0 0 10px ${getColor('gray')};
  -webkit-box-shadow: inset 0 0 10px ${getColor('gray')};
  box-shadow: inset 0 0 10px ${getColor('gray')};
`

export const EmptyTableText = styled.div`
  width: 330px;
  text-align: center;
`

import styled from 'styled-components'

interface ImgContainerProps {
  smallContainer: boolean
}

export const ImgContainer = styled.div<ImgContainerProps>`
  width: ${({ smallContainer }) => (smallContainer ? 100 : 170)}px;
  height: ${({ smallContainer }) => (smallContainer ? 100 : 170)}px;
  overflow: hidden;
`

export const Img = styled.img`
  width: 100%;
  height: auto;
  margin-bottom: 40px;
  border-radius: 5px;
  object-fit: cover;
  pointer-events: none;
`

export const EmptyDataContainer = styled.div`
  display: flex;
  align-items: center;
  flex-direction: column;
  row-gap: 40px;
  width: 100%;
  margin-top: 63px;
  margin-bottom: 32px;
  font-family: 'Roboto', sans-serif;
  font-size: 14px;
`

export const EmptyDataText = styled.div`
  max-width: 330px;
  width: 100%;
  text-align: center;
`

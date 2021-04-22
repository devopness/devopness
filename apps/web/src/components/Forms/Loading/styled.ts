import styled from 'styled-components'

export const Container = styled.div``

export const WrapperTitle = styled.div`
  margin-bottom: 20px;
`

export const WrapperParagraph = styled.div`
  margin-bottom: 20px;

  & > div:nth-child(1) {
    margin-bottom: 10px;
  }
`
export const Line = styled.div`
  box-sizing: border-box;
  width: 100%;
  height: 1px;
  background-color: #dde4fd;
`

export const WrapperButton = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  height: 126px;

  & > div:nth-child(1) {
    margin-right: 30px;
  }
`

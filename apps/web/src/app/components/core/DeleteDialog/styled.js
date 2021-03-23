import styled from 'styled-components'
import CoreButton from 'app/components/core/Button'
import {
  Input,
  Label,
} from '../../../../components/Forms'
import { getFont, getColor } from 'src/helpers/theme'

export const FormBody = styled.div`
  margin-top: 30px;
  text-align: center;
`
export const CancelButton = styled(CoreButton)`
  margin-right: 30px;
`

export const InputStyled = styled(Input)`
  margin-bottom: 30px;
`
export const LabelStyled = styled(Label)`
  font-size: 18px;
  font-weight: bold;
`

export const Container = styled.div`
  padding: 20px 50px 40px 50px;
  width: 600px;
  font-family: ${getFont()};
`

export const Header = styled.h1`
  text-align: center;
  font-family: inherit;
  margin-bottom: 50px;
`

export const SubText = styled.p`
  text-align: center;
  font-family: inherit;
  margin-bottom: 25px;
`

export const TableContainer = styled.div`
  border-radius: 10px;
  overflow: hidden;
  font-family: inherit;
  border: 1px solid ${getColor('stroke')};
`

export { CoreButton as Button }

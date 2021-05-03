import React, { Fragment } from 'react'
import { TableTr } from '../styled'

import {
  ButtonWrapper,
  LoadingBar,
  LoadingButton,
  CheckboxLoading,
  LoadingWrapper,
} from './styled'

interface LinesLoadingProps {
  smallContainer?: boolean
  buttonLoadingEffect?: boolean
  numberOfColumns: number
}

const createIntegerList = (size: number) =>
  Array.from(Array(size), (_, index) => index)

const LOADING_EFFECTS = {
  CHECKBOX_LOADING: <CheckboxLoading />,
  BUTTON_LOADING: (
    <ButtonWrapper>
      <LoadingButton />
      <LoadingButton />
    </ButtonWrapper>
  ),
  BAR_LOADING: <LoadingBar />,
}

const collumnLoadingEffect = (
  columnOrder: number,
  numberOfColumns: number,
  buttonLoadingEffect: boolean
) => {
  const { BUTTON_LOADING, CHECKBOX_LOADING, BAR_LOADING } = LOADING_EFFECTS

  if (columnOrder === numberOfColumns) {
    return (
      <LoadingWrapper alignEnd>
        {buttonLoadingEffect ? BUTTON_LOADING : CHECKBOX_LOADING}
      </LoadingWrapper>
    )
  }
  return (
    <LoadingWrapper>
      {columnOrder === 1 && CHECKBOX_LOADING}
      {BAR_LOADING}
    </LoadingWrapper>
  )
}

const LinesLoading = ({
  smallContainer = false,
  numberOfColumns = 0,
  buttonLoadingEffect = false,
}: LinesLoadingProps) => {
  const rows = smallContainer ? createIntegerList(3) : createIntegerList(5)
  const columns = createIntegerList(numberOfColumns)

  return (
    <Fragment>
      {rows.map((rowNumber) => (
        <TableTr key={`row${rowNumber}`} loadingEffect>
          {columns.map((columnNumber) => (
            <td key={`column${columnNumber}`} className="normal-td">
              {collumnLoadingEffect(
                columnNumber + 1,
                numberOfColumns,
                buttonLoadingEffect
              )}
            </td>
          ))}
        </TableTr>
      ))}
    </Fragment>
  )
}

export default LinesLoading

import React, { Fragment } from 'react'
import { TableTr } from '../styled'

import {
  ButtonWrapper,
  LoadingBar,
  LoadingButton,
  LoadingIcon,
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
  LOADING_ICON: <LoadingIcon />,
  LOADING_BUTTON: (
    <ButtonWrapper>
      <LoadingButton />
      <LoadingButton />
    </ButtonWrapper>
  ),
  LOADING_BAR: <LoadingBar />,
}

const collumnLoadingEffect = (
  columnOrder: number,
  numberOfColumns: number,
  buttonLoadingEffect: boolean
) => {
  const { LOADING_BUTTON, LOADING_ICON, LOADING_BAR } = LOADING_EFFECTS

  if (columnOrder === numberOfColumns) {
    return (
      <LoadingWrapper alignEnd>
        {buttonLoadingEffect ? LOADING_BUTTON : LOADING_ICON}
      </LoadingWrapper>
    )
  }
  return (
    <LoadingWrapper>
      {columnOrder === 1 && LOADING_ICON}
      {LOADING_BAR}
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

import React from 'react'

import { Skeleton } from '@devopness/ui-react'

import {
  TableWrapper,
  BaseTable,
  TableTr,
  ButtonWrapper,
  LoadingWrapper,
} from './styled'

export enum RowVariation {
  TWO_BUTTONS_EFFECT = 'TWO_BUTTONS_EFFECT',
  ONE_BUTTON_EFFECT = 'ONE_BUTTON_EFFECT',
  CHECKBOX_EFFECT = 'CHECKBOX_EFFECT',
  CHECKBOX_EFFECT_WITH_BAR = 'CHECKBOX_EFFECT_WITH_BAR',
  BAR_EFFECT = 'BAR_EFFECT',
}

export enum HeaderVariation {
  CHECKBOX_EFFECT = 'CHECKBOX_EFFECT',
  BAR_EFFECT = 'BAR_EFFECT',
}

export interface CellProps {
  name: string
  rowVariation: RowVariation
  headerVariation?: HeaderVariation
  alignEnd?: boolean
}

export interface LoadingProps {
  cells: readonly CellProps[]
  lines?: number
  smallContainer?: boolean
}

const LOADING_EFFECTS = {
  CHECKBOX_EFFECT: (
    <Skeleton
      width={20}
      height={20}
      borderRadius={5}
    />
  ),
  ONE_BUTTON_EFFECT: (
    <ButtonWrapper>
      <Skeleton
        width={80}
        height={25}
        borderRadius={25}
      />
    </ButtonWrapper>
  ),
  TWO_BUTTONS_EFFECT: (
    <ButtonWrapper>
      <Skeleton
        width={80}
        height={25}
        borderRadius={25}
      />
      <Skeleton
        width={80}
        height={25}
        borderRadius={25}
      />
    </ButtonWrapper>
  ),
  BAR_EFFECT: (
    <Skeleton
      widthPercent={80}
      height={12}
      borderRadius={2}
    />
  ),
  CHECKBOX_EFFECT_WITH_BAR: (
    <>
      <Skeleton
        width={20}
        height={20}
        borderRadius={5}
      />
      <Skeleton
        widthPercent={60}
        height={12}
        borderRadius={2}
      />
    </>
  ),
}

const createIntegerList = (size: number) =>
  Array.from(Array(size), (_, index) => index)

function Loading({ cells, lines = 5, smallContainer }: LoadingProps) {
  const linesList = createIntegerList(lines)

  return (
    <TableWrapper>
      <BaseTable smallContainer={Boolean(smallContainer)}>
        <thead>
          <tr>
            {cells?.map((header, index: number) => (
              <th
                key={index}
                className="translate"
              >
                <LoadingWrapper alignEnd={Boolean(header.alignEnd)}>
                  {!header.headerVariation && header.name}
                  {header.headerVariation &&
                    LOADING_EFFECTS[header.headerVariation]}
                </LoadingWrapper>
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {linesList.map((_, rowIndex) => (
            <TableTr
              key={`row-${rowIndex}`}
              numberOfColumns={cells?.length}
            >
              {cells?.map((header, columnIndex) => (
                <td key={`col-${columnIndex}`}>
                  <LoadingWrapper alignEnd={Boolean(header.alignEnd)}>
                    {LOADING_EFFECTS[header.rowVariation]}
                  </LoadingWrapper>
                </td>
              ))}
            </TableTr>
          ))}
        </tbody>
      </BaseTable>
    </TableWrapper>
  )
}

export default Loading

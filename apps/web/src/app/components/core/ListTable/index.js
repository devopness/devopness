import React from 'react'
import { useTable } from 'react-table'
import PropTypes from 'prop-types'
import { Animated } from 'react-animated-css'

import {
  BaseTable,
  TableWrapper,
  EmptyTable,
  PlaceholderSquare,
  EmptyTableText,
  LoadingWrapper,
  LoadingIcon,
  LoadingButton,
  LoadingBar,
  ButtonWrapper,
  BodyRow
} from './styled'

const ListTable = ({ columns, data, color, hoverColor, buttons, loading, selected }) => {
  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
  } = useTable({ columns, data })

  const emptyData = data.length === 0

  return (
    <TableWrapper>
      <BaseTable
        {...getTableProps()}
        loading={loading ? 1 : 0}
        hoverColor={hoverColor}
        buttons={buttons}
        empty={emptyData}
        columns={columns.length}
      >
        <thead>
          {
            headerGroups.map(headerGroup => (
              <tr {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map(column => (
                  <th {...column.getHeaderProps()}> {column.render('Header')} </th>
                ))}
              </tr>
            ))
          }
        </thead>

        <tbody {...getTableBodyProps()}>
          {
            loading
              ? [1, 2, 3, 4, 5].map((item) =>
                <tr key={item}>
                  {
                    columns.map((_, index) =>
                      <td key={index}>
                        <Animated
                          style={{ animationIterationCount: 'infinite' }}
                          animationIn='flash'
                          animationOut='flash'
                          animationInDuration={3000}
                        >
                          <LoadingWrapper>
                            { index === 0 && <LoadingIcon /> }
                            {
                              buttons && index === columns.length - 1
                                ? <ButtonWrapper>
                                  <LoadingButton style={{ marginRight: 15 }} />
                                  <LoadingButton />
                                </ButtonWrapper>
                                : <LoadingBar />
                            }
                          </LoadingWrapper>
                        </Animated>
                      </td>)
                  }
                </tr>)
              : rows.map(row => {
                prepareRow(row)
                return (
                  <BodyRow {...row.getRowProps()} hoverColor={hoverColor} selected={selected && selected.find(e => e === row.id)}>
                    {row.cells.map(cell => {
                      return <td {...cell.getCellProps()}> {cell.render('Cell')} </td>
                    })}
                  </BodyRow>
                )
              })
          }
        </tbody>

      </BaseTable>
      {
        emptyData && !loading &&
          <EmptyTable>
            <PlaceholderSquare color={color} />
            <EmptyTableText>You do not have any items created for this module. To create use the Add button above.</EmptyTableText>
          </EmptyTable>
      }
    </TableWrapper>
  )
}

ListTable.propTypes = {
  columns: PropTypes.array,
  data: PropTypes.array,
  color: PropTypes.string,
  hoverColor: PropTypes.string,
  buttons: PropTypes.bool,
  loading: PropTypes.bool,
  selected: PropTypes.array
}

export default ListTable

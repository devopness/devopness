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
  BodyRow,
  CellWrapper,
  CellValue
} from './styled'

const ListTable = ({ columns, data, color, hoverColor, buttons, loading, selected, formsListTable, emptyTableMessage }) => {
  const emptyTableDefaultMessage = `
    You do not have any items created for this module.
    To create use the Add button above.
  `
  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
  } = useTable({ columns, data })

  const getEffectLoaderBody = (index, columns) => {
    const loadingComponents = {
      loadingIcon: <LoadingIcon />,
      loadingButtons: <>
        <ButtonWrapper>
          <LoadingButton style={{ marginRight: 15 }} />
          <LoadingButton />
        </ButtonWrapper>
      </>,
      loadingBar: <LoadingBar />
    }

    const lastColumn = index === columns.length - 1

    let loadingComponent = loadingComponents.loadingIcon

    if (lastColumn) {
      const { loadingButtons, loadingIcon } = loadingComponents
      loadingComponent = buttons ? loadingButtons : loadingIcon
    } else {
      loadingComponent = (<>
        { index === 0 && loadingComponents.loadingIcon }
        { loadingComponents.loadingBar }
      </>
      )
    }

    return <LoadingWrapper end={lastColumn ? 1 : 0}>{ loadingComponent }</LoadingWrapper>
  }

  const handleHeader = (column, lastColumn) => {
    if (loading && !buttons && lastColumn) {
      return <LoadingWrapper end><LoadingIcon /></LoadingWrapper>
    } else {
      return column.render('Header')
    }
  }

  const handleLoading = () => {
    const loadItems = formsListTable ? [1, 2, 3] : [1, 2, 3, 4, 5]

    return loadItems.map((item) =>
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
                { getEffectLoaderBody(index, columns) }
              </Animated>
            </td>)
        }
      </tr>)
  }

  const handleCellData = (cell) => {
    if (cell.props.value === '' || cell.props.value === null) {
      return '—'
    }

    return cell
  }

  const handleRows = (rowsTable) => {
    return rowsTable.map((row, indexRow) => {
      prepareRow(row)

      return (
        <BodyRow
          {...row.getRowProps()}
          hoverColor={hoverColor}
          selected={selected && selected.find(e => e === row.id)}
          key={`row${indexRow}`}
        >
          {
            row.cells.map((cell, indexTd) => (<>
              <td key={`td${indexTd}`} {...cell.getCellProps()}>
                <CellWrapper lastCell={row.cells.length === (indexTd + 1)} >
                  <CellValue>{ handleCellData(cell.render('Cell')) }</CellValue>
                </CellWrapper>
              </td>
            </>))
          }
        </BodyRow>
      )
    })
  }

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
        formsListTable={formsListTable}
      >
        <thead>
          {
            headerGroups.map(headerGroup => (
              <tr {...headerGroup.getHeaderGroupProps()}>
                {
                  headerGroup.headers.map((column, index) => (
                    <th {...column.getHeaderProps()}>
                      {
                        handleHeader(column, (index === columns.length - 1))
                      }
                    </th>
                  ))
                }
              </tr>
            ))
          }
        </thead>

        <tbody {...getTableBodyProps()}>
          { loading ? handleLoading() : handleRows(rows) }
        </tbody>

      </BaseTable>
      {
        emptyData && !loading &&
          <EmptyTable formsListTable={formsListTable}>
            <PlaceholderSquare color={color} formsListTable={formsListTable} />
            <EmptyTableText>
              { emptyTableMessage || emptyTableDefaultMessage }
            </EmptyTableText>
          </EmptyTable>
      }
    </TableWrapper>
  )
}
ListTable.defaultProps = {
  columns: [],
  data: [],
  color: '',
  hoverColor: '',
  buttons: false,
  loading: false,
  selected: [],
  formsListTable: false,
  emptyTableMessage: ''
}

ListTable.propTypes = {
  columns: PropTypes.array,
  data: PropTypes.array,
  color: PropTypes.string,
  hoverColor: PropTypes.string,
  buttons: PropTypes.bool,
  loading: PropTypes.bool,
  selected: PropTypes.array,
  formsListTable: PropTypes.bool,
  emptyTableMessage: PropTypes.string
}

export default ListTable

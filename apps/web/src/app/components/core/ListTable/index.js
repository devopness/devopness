import React, { Fragment, useCallback, useMemo } from 'react'
import { useTable, useExpanded } from 'react-table'
import PropTypes from 'prop-types'
import { Animated } from 'react-animated-css'

import EmptyTable from './EmptyTable'

import {
  BaseTable,
  TableWrapper,
  LoadingWrapper,
  LoadingIcon,
  LoadingButton,
  LoadingBar,
  ButtonWrapper,
  TableTr,
  CellWrapper,
  CellValue
} from './styled'

const ListTable = ({
  columns,
  data,
  color,
  hoverColor,
  buttons,
  loading,
  formsListTable,
  emptyTableMessage,
  skeletonImage,
  disabledTable,
  renderRowSubComponent,
  isStaticSubcomponent
}) => {
  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
    visibleColumns,
  } = useTable({ columns, data }, useExpanded)

  const getEffectLoaderBody = useCallback((index, columns) => {
    const loadingComponents = {
      loadingIcon: <LoadingIcon />,
      loadingButtons: <ButtonWrapper>
        <LoadingButton style={{ marginRight: 15 }} />
        <LoadingButton />
      </ButtonWrapper>,
      loadingBar: <LoadingBar />
    }

    const lastColumn = index === columns.length - 1

    let loadingComponent = loadingComponents.loadingIcon

    if (lastColumn) {
      const { loadingButtons, loadingIcon } = loadingComponents
      loadingComponent = buttons ? loadingButtons : loadingIcon
    } else {
      loadingComponent = (<Fragment>
        { index === 0 && loadingComponents.loadingIcon}
        { loadingComponents.loadingBar}
      </Fragment>
      )
    }

    return <LoadingWrapper end={lastColumn ? 1 : 0}>{loadingComponent}</LoadingWrapper>
  }, [])

  const handleHeader = (column, lastColumn) => {
    if (loading && !buttons && lastColumn) {
      return <LoadingWrapper end={1}><LoadingIcon /></LoadingWrapper>
    } else {
      return column.render('Header')
    }
  }

  const handleLineLoading = useMemo(() => {
    const loadItems = formsListTable ? [1, 2, 3] : [1, 2, 3, 4, 5]

    return loadItems.map((_, index) => (
      <tr key={`row${index}`}>
        {
          columns.map((_, index) =>
            <td key={`column${index}`}>
              <Animated
                style={{ animationIterationCount: 'infinite' }}
                animationIn='flash'
                animationOut='flash'
                animationInDuration={3000}
              >
                {getEffectLoaderBody(index, columns)}
              </Animated>
            </td>)
        }
      </tr>
    ))
  }, [formsListTable])

  const handleCellData = (cell) => {
    if (cell.props.value === '' || cell.props.value === null) {
      return '—'
    }

    return cell
  }

  const emptyData = data.length === 0

  return (
    <TableWrapper formsListTable >
      <BaseTable
        {...getTableProps()}
        loading={loading ? 1 : 0}
        hoverColor={hoverColor}
        buttons={buttons}
        empty={emptyData}
        disabled={disabledTable}
        columns={columns.length}
        formsListTable={formsListTable}
      >
        <thead>
          {headerGroups.map(headerGroup => (
            <tr {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map((column, index) => (
                <th className='translate' {...column.getHeaderProps()}>{handleHeader(column, (index === columns.length - 1))}</th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody {...getTableBodyProps()}>
          {loading && handleLineLoading}
          {
            (!loading) &&
            rows.map((row, index) => {
              prepareRow(row)

              const rowProps = {
                ...row.getRowProps()
              }
              if (rowProps.hasOwnProperty('role')) {
                delete rowProps.role
              }

              return (
                <Fragment key={rowProps.key}>
                  <TableTr
                    {...row.getRowProps()}
                    key={index}
                    disabledRow={row.original?.disabled}
                  >
                    {
                      row.cells.map((cell, indexTd) => (
                        <td key={indexTd} {...cell.getCellProps()}>
                          <CellWrapper
                            key={`cell-wrapper-${indexTd}`}
                            lastCell={row.cells.length === (indexTd + 1)}
                          >
                            <CellValue key={`cell-value-${indexTd}`} >
                              {handleCellData(cell.render('Cell'))}
                            </CellValue>
                          </CellWrapper>
                        </td>
                      ))
                    }
                  </TableTr>
                  {
                    (isStaticSubcomponent && row.isExpanded && row.subRows.length === 0) &&
                    <TableTr key={`${rowProps.key}-expanded-${index}`}>
                      <td
                        key={`${rowProps.key}-log-${index}`}
                        colSpan={visibleColumns.length}
                        className='expanded-td'
                      >
                        {renderRowSubComponent({ row })}
                      </td>
                    </TableTr>
                  }
                </Fragment>
              )
            })
          }
        </tbody>

      </BaseTable>
      {
        emptyData && !loading &&
        <EmptyTable
          color={color}
          emptyImage={skeletonImage}
          formsListTable={formsListTable}
          emptyTableMessage={emptyTableMessage}
        />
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
  formsListTable: false,
  emptyTableMessage: '',
  isStaticSubcomponent: false
}

ListTable.propTypes = {
  columns: PropTypes.array,
  data: PropTypes.array,
  color: PropTypes.string,
  hoverColor: PropTypes.string,
  buttons: PropTypes.bool,
  loading: PropTypes.bool,
  formsListTable: PropTypes.bool,
  emptyTableMessage: PropTypes.string,
  skeletonImage: PropTypes.node,
  disabledTable: PropTypes.bool,
  renderRowSubComponent: PropTypes.any,
  isStaticSubcomponent: PropTypes.bool,
}

export default ListTable

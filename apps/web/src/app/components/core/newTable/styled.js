import styled from 'styled-components'

export const BaseTable = styled.table`
  width: 100%;
  border: 1px solid #dfe6ff;
  border-spacing: 0;
  border-radius: 10px 10px 0 0;
  font-size: 14px;
  font-family: 'Montserrat', sans-serif;

  th {
    background-color: #f8f9ff;
    padding: 20px;
    text-align: left;
    text-transform: uppercase;
    font-weight: normal;

    &:first-child {
      border-radius: 10px 0 0 0;
    }

    &:last-child {
      border-radius: 0 10px 0 0;
    }
  }

  tr {
    &:hover {
      background-color: #f8f9ff;
    }
  }

  td {
    padding: 10px 20px;
  }
`

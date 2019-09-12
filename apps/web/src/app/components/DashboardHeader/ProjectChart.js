import React, { useState } from 'react'
import moment from 'moment'
import PropTypes from 'prop-types'
import styled from 'styled-components'
import Grid from '@material-ui/core/Grid'
import { Line } from 'react-chartjs-2'

import Text from 'app/components/core/Text'
import { getColor } from 'app/helpers/theme'

const generateChartValue = () => Math.round(Math.random() * 50)
const generateChartData = () => [
  { date: moment().subtract(7, 'day'), value: generateChartValue() },
  { date: moment().subtract(6, 'day'), value: generateChartValue() },
  { date: moment().subtract(5, 'day'), value: generateChartValue() },
  { date: moment().subtract(4, 'day'), value: generateChartValue() },
  { date: moment().subtract(3, 'day'), value: generateChartValue() },
  { date: moment().subtract(2, 'day'), value: generateChartValue() },
  { date: moment().subtract(1, 'day'), value: generateChartValue() },
]
const CONST_CHART = generateChartData()

const ProjectChart = ({ className }) => {
  const [data, setData] = useState(generateChartData())
  const generateNewLastValue = (list) => [
    ...list.slice(0, -1),
    { date: moment().subtract(1, 'day'), value: generateChartValue() },
  ]

  setTimeout(() => {
    setData(generateNewLastValue(data))
  }, 2000)

  return (
    <Grid container className={className}>
      <Grid item xs={12}>
        <Text color='secondary' variant='h6'>
          Latency
        </Text>

        <Line
          data={{
            labels: CONST_CHART.map(({ date }) => date.fromNow()),
            datasets: [
              {
                backgroundColor: `${getColor('primary')}88`,
                data: data.map(({ value }) => value),
                borderWidth: 1,
                label: 'Server latency',
              },
              {
                backgroundColor: `${getColor('secondaryVariant')}88`,
                data: CONST_CHART.map(({ value }) => value),
                borderWidth: 1,
                label: 'Global latency',
              },
            ],
          }}
          options={{
            legend: {
              display: false
            },
          }}
        />
      </Grid>
    </Grid>
  )
}

ProjectChart.propTypes = {
  className: PropTypes.string.isRequired,
}

export default styled(ProjectChart)`
  h6 {
    margin-bottom: 20px;
  }
`

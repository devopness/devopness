import React from 'react'
import PropTypes from 'prop-types'
import { Animated } from 'react-animated-css'
import moment from 'moment'

import {
  Grid,
  Card,
  CategoryTitle,
  Row,
  Paragraph,
  ItemLabel,
  ItemText,
  ItemUrl,
  LineLoadingSkeleton
} from './styled'

export const LoadingSkeleton = () => {
  return (
    <Grid>
      <Card>
        <Animated
          style={{ animationIterationCount: 'infinite' }}
          animationIn='flash'
          animationOut='flash'
          animationInDuration={3000}
        >
          <Row><LineLoadingSkeleton percent={50} /></Row>
          <Row><LineLoadingSkeleton small percent={30} /></Row>
          <Row><LineLoadingSkeleton small percent={50} /></Row>
        </Animated>
      </Card>
      <Card>
        <Animated
          style={{ animationIterationCount: 'infinite' }}
          animationIn='flash'
          animationOut='flash'
          animationInDuration={3000}
        >
          <Row><LineLoadingSkeleton percent={50} /></Row>
          <Row><LineLoadingSkeleton small percent={30} /></Row>
          <Row><LineLoadingSkeleton small percent={50} /></Row>
          <Row><LineLoadingSkeleton small percent={50} /></Row>
        </Animated>
      </Card>
    </Grid>
  )
}

const ViewDetails = ({ data }) => {
  const formatDate = (value) => {
    return moment(value).format('MMMM DD, YYYY, HH:mm:ss')
  }

  const formatBoolean = (value) => {
    if (['true', 'false'].indexOf(`${value}`) !== -1) {
      return `${value}` === 'true' ? 'Yes' : 'No'
    }

    return 'Invalid boolean'
  }

  const formatRow = (detail, indexDetails) => {
    if (!detail.value) {
      return (<>
        <Paragraph key={`paragraph${indexDetails}`}>
          <ItemLabel>{detail.label}:</ItemLabel>
          <ItemText ligthColor >—</ItemText>
        </Paragraph>
      </>)
    }

    const formatUrl = (value) => {
      if (value.indexOf('https://') === -1 && value.indexOf('http://') === -1) {
        return `https://${value}`
      }

      return value
    }

    switch (detail.type) {
      case 'text':
        return (<>
          <Paragraph key={`paragraph${indexDetails}`}>
            <ItemLabel>{detail.label}:</ItemLabel>
            <ItemText>{detail.value}</ItemText>
          </Paragraph>
        </>)
      case 'date':
        const valueDate = formatDate(detail.value)
        return (<>
          <Paragraph key={`paragraph${indexDetails}`}>
            <ItemLabel>{detail.label}:</ItemLabel>
            <ItemText>{valueDate}</ItemText>
          </Paragraph>
        </>)
      case 'bool':
        const valueBoolean = formatBoolean(detail.value)
        return (<>
          <Paragraph key={`paragraph${indexDetails}`}>
            <ItemLabel>{detail.label}?</ItemLabel>
            <ItemText>{valueBoolean}</ItemText>
          </Paragraph>
        </>)
      case 'url':
        return (<>
          <Paragraph key={`paragraph${indexDetails}`}>
            <ItemLabel>{detail.label}:</ItemLabel>
            <ItemUrl href={formatUrl(detail.value)}>{detail.value}</ItemUrl>
          </Paragraph>
        </>)
    }
  }

  return (<>
    {
      data.length
        ? <Grid>
          {
            data.map((information, index) => (
              <Card key={index}>
                <Row><CategoryTitle>{ information.category }</CategoryTitle></Row>
                {
                  information.items.map((detail, indexDetails) => (
                    <Row key={`row${indexDetails}`}>
                      { formatRow(detail, indexDetails) }
                    </Row>
                  ))
                }
              </Card>
            ))
          }
        </Grid>
        : <LoadingSkeleton />
    }
  </>)
}

ViewDetails.propTypes = {
  data: PropTypes.array
}

export default ViewDetails

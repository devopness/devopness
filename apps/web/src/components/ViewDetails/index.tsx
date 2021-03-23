import React from 'react'
import moment from 'moment'

import LoadingSkeleton from './LoadingSkeleton'

import {
  Grid,
  Card,
  CategoryTitle,
  Row,
  Paragraph,
  ItemLabel,
  ItemText,
  ItemTextBasic,
  ItemUrl,
} from './styled'

export enum DetailsItemTypes {
  Boolean = 'bool',
  Text = 'text',
  Date = 'date',
  Url = 'url',
}

export interface DetailsItem {
  label: string;
  value: any;
  type: DetailsItemTypes;
}

export interface Details {
  category: string;
  items: DetailsItem[];
}

export interface ViewDetailsProps {
  data: Details[];
  loadingActive?: boolean;
  hasSslCertificate?: boolean;
}

const ViewDetails = (
  props: ViewDetailsProps
): JSX.Element => {
  const formatDate = (value: string) => {
    return moment(value).format(
      'MMMM DD, YYYY, HH:mm:ss'
    )
  }

  const formatBoolean = (value: any) => {
    if ([true, false, 1, 0].includes(value)) {
      return value ? 'Yes' : 'No'
    }

    return 'Invalid boolean'
  }

  const formatRow = (detail: DetailsItem, indexDetails: number) => {
    if (detail.value?.length === 0 || !detail.value) {
      return (<Paragraph key={`paragraph${indexDetails}`}>
        <ItemLabel className='translate'>{detail.label}:</ItemLabel>
        <ItemTextBasic>—</ItemTextBasic>
      </Paragraph>
      )
    }

    const formatUrl = (value: string) => {
      if (value.indexOf('https://') === -1 && value.indexOf('http://') === -1) {
        const protocol: string = props.hasSslCertificate ? 'https' : 'http'
        return `${protocol}://${value}`
      }

      return value
    }

    switch (detail.type) {
      case 'text':
        return (<>
          <Paragraph key={`paragraph${indexDetails}`}>
            <ItemLabel className='translate'>{detail.label}:</ItemLabel>
            <ItemText>{detail.value}</ItemText>
          </Paragraph>
        </>)
      case 'date':
        const valueDate = formatDate(detail.value)
        return (<>
          <Paragraph key={`paragraph${indexDetails}`}>
            <ItemLabel className='translate'>{detail.label}:</ItemLabel>
            <ItemText className='translate'>{valueDate}</ItemText>
          </Paragraph>
        </>)
      case 'bool':
        const valueBoolean = formatBoolean(detail.value)
        return (<>
          <Paragraph key={`paragraph${indexDetails}`}>
            <ItemLabel className='translate'>{detail.label}?</ItemLabel>
            <ItemText className='translate'>{valueBoolean}</ItemText>
          </Paragraph>
        </>)
      case 'url':
        return (<>
          <Paragraph key={`paragraph${indexDetails}`}>
            <ItemLabel className='translate'>{detail.label}:</ItemLabel>
            <ItemUrl href={formatUrl(detail.value)}>{detail.value}</ItemUrl>
          </Paragraph>
        </>)
    }
  }

  if (!props.data?.length) {
    return <LoadingSkeleton />
  }

  return (
    <Grid>
      {
        props.data.map((detail, indexDetail) => (
          <Card key={indexDetail}>
            <Row><CategoryTitle className='translate'>{detail.category}</CategoryTitle></Row>
            {
              detail.items.map((item, indexItem) => (
                <Row key={`row${indexItem}`} className='translate'>
                  {formatRow(item, indexItem)}
                </Row>
              )
              )
            }
          </Card>
        ))
      }
    </Grid>
  )
}

export default ViewDetails

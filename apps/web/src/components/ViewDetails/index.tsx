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
  Boolean = "bool",
  Text = "text",
  Date = "date",
  Url = "url",
}

export type DetailsItem = {
  label: string;
  value: any;
  type: DetailsItemTypes;
}

export type Details = {
  category: string;
  items: DetailsItem[];
}

export interface ViewDetailsProps {
  data: Details[];
  loadingActive?: boolean;
}

const ViewDetails: React.FC<ViewDetailsProps> = (props): JSX.Element => {
  const formatDate = (value: string) => {
    return moment(value).format('MMMM DD, YYYY, HH:mm:ss')
  }

  const formatBoolean = (value: any) => {
    if ([true, false, 1, 0].includes(value)) {
      return value ? 'Yes' : 'No'
    }

    return 'Invalid boolean'
  }

  const formatRow = (detail: DetailsItem, indexDetails: number) => {
    if (detail.value === null || detail.value.length === 0) {
      return (<>
        <Paragraph key={`paragraph${indexDetails}`}>
          <ItemLabel>{detail.label}:</ItemLabel>
          <ItemTextBasic>—</ItemTextBasic>
        </Paragraph>
      </>)
    }

    const formatUrl = (value: string) => {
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


  if (props.data.length === 0) {
    return <LoadingSkeleton />
  }

  return (
    <Grid>
      {
        props.data.map((detail, indexDetail) => (
          <Card key={indexDetail}>
            <Row><CategoryTitle>{ detail.category }</CategoryTitle></Row>
            {
              detail.items.map((item, indexItem) => (<Row key={`row${indexItem}`}>
                  { formatRow(item, indexItem) }
                </Row>)
              )
            }
          </Card>
        ))
      }
    </Grid>
  )
}

export default ViewDetails

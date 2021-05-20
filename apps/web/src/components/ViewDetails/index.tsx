import React from 'react'
import moment from 'moment'

import {
  Container,
  SectionDetail,
  Title,
  Row,
  Paragraph,
  Label,
  Text,
  Link,
} from './styled'

export enum DetailsItemTypes {
  Boolean = 'bool',
  Text = 'text',
  Date = 'date',
  Url = 'url',
}

export interface DetailsItem {
  label: string
  value: any
  type: DetailsItemTypes
}

export interface Details {
  category: string
  items: DetailsItem[]
}

export interface ViewDetailsProps {
  data: Details[]
  hasSslCertificate?: boolean
}

export interface DetailsContentProps {
  label: string
  value: any
  type: string
  hasSslCertificate?: boolean
}

const formatDate = (value: string) => {
  return moment(value).format('MMMM DD, YYYY, HH:mm:ss')
}

const formatBoolean = (value: any) => {
  if ([true, false, 1, 0].includes(value)) {
    return value ? 'Yes' : 'No'
  }

  return 'Invalid boolean'
}

const formatValueByType = (value: any, type: DetailsItemTypes) => {
  if (value && type === 'bool') {
    return formatBoolean(value)
  }

  if (value && type === 'date') {
    return formatDate(value)
  }
  return value || '—'
}

const DetailsContent = ({
  label,
  value,
  type,
  hasSslCertificate,
}: DetailsContentProps) => {
  if (type === 'url') {
    const formatUrl = (value: string) => {
      if (value.indexOf('https://') === -1 && value.indexOf('http://') === -1) {
        const protocol: string = hasSslCertificate ? 'https' : 'http'
        return `${protocol}://${value}`
      }

      return value
    }

    return (
      <Paragraph>
        <Label className="translate">{label}:</Label>
        <Link href={formatUrl(value)}>{value}</Link>
      </Paragraph>
    )
  }

  return (
    <Paragraph>
      <Label className="translate">
        {label}
        {type === 'bool' ? '?' : ':'}
      </Label>
      <Text className="translate">{value}</Text>
    </Paragraph>
  )
}

const ViewDetails = ({ data, hasSslCertificate }: ViewDetailsProps) => {
  const handleDetailsContent = ({ type, label, value }: DetailsItem) => {
    if (type === 'url') {
      return (
        <DetailsContent
          type="url"
          label={label}
          value={value}
          hasSslCertificate={hasSslCertificate}
        />
      )
    }

    let formattedValue = formatValueByType(value, type)

    return (
      <DetailsContent type="default" label={label} value={formattedValue} />
    )
  }

  return (
    <Container>
      {data.map((detail, indexDetail) => (
        <SectionDetail key={indexDetail}>
          <Row>
            <Title className="translate">{detail.category}</Title>
          </Row>
          {detail.items.map((item, indexItem) => (
            <Row key={`row${indexItem}`} className="translate">
              {handleDetailsContent(item)}
            </Row>
          ))}
        </SectionDetail>
      ))}
    </Container>
  )
}

export default ViewDetails

import React from 'react'

import moment from 'moment'

import Link from '../Link'
import {
  Container,
  DetailViewSection,
  LineWrapper,
  Title,
  Paragraph,
  Label,
  Text,
} from './styled'

export enum DetailsItemTypes {
  Boolean = 'bool',
  Text = 'text',
  Date = 'date',
  Url = 'url',
}

export interface DetailsItem {
  label: string
  value: React.ReactNode
  type: DetailsItemTypes
  link?: string
  isExternalLink?: boolean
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
  value: React.ReactNode
  type: string
  hasSslCertificate?: boolean
  link?: string
  isExternalLink?: boolean
}

const formatDate = (value: string) => {
  if (value) {
    return moment(value).format('MMMM DD, YYYY, HH:mm:ss')
  }
  return '—'
}

export const formatValueByType = (value: any, type: DetailsItemTypes) => {
  if (value) {
    if (type === 'bool') {
      return value ? 'Yes' : 'No'
    }
    if (type === 'date') {
      return formatDate(value)
    }
    return value
  }
  return '—'
}

const DetailsContent = ({
  label,
  value,
  type,
  hasSslCertificate,
  link,
  isExternalLink,
}: DetailsContentProps) => {
  if (type === 'url') {
    const formatUrl = (value: string | undefined) => {
      if (value) {
        if (
          value.indexOf('https://') === -1 &&
          value.indexOf('http://') === -1
        ) {
          const protocol: string = hasSslCertificate ? 'https' : 'http'
          return `${protocol}://${value}`
        }
      }

      return '—'
    }

    return (
      <Paragraph>
        <Label className="translate">{label}:</Label>
        <Link
          target="_blank"
          style={{
            marginLeft: '5px',
            wordBreak: 'break-all',
          }}
          isExternalUrl={isExternalLink ?? false}
          to={link || formatUrl(value?.toString())}
        >
          {value}
        </Link>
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
  const handleDetailsContent = ({
    type,
    label,
    value,
    link,
    isExternalLink,
  }: DetailsItem) => {
    if (type === 'url') {
      return (
        <DetailsContent
          type="url"
          label={label}
          value={value}
          link={link}
          isExternalLink={isExternalLink}
          hasSslCertificate={hasSslCertificate}
        />
      )
    }

    let formattedValue = formatValueByType(value, type)

    return (
      <DetailsContent
        type="default"
        label={label}
        value={formattedValue}
      />
    )
  }

  return (
    <Container>
      {data.map((detail) => (
        <DetailViewSection key={detail.category}>
          <LineWrapper>
            <Title className="translate">{detail.category}</Title>
          </LineWrapper>
          {detail.items.map((item) => (
            <LineWrapper
              key={`row${item.label}`}
              className="translate"
            >
              {handleDetailsContent(item)}
            </LineWrapper>
          ))}
        </DetailViewSection>
      ))}
    </Container>
  )
}

export default ViewDetails

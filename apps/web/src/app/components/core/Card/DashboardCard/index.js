import React from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'
import { get } from 'lodash'

import CircleCounter from 'app/components/core/CircleCounter'

import {
  MiniCard,
  TitleContainer,
  ActionContainer,
  ImageContainer,
  ActionButtonContainer,
  ActionButton,
  Title,
  ActionText,
  Link,
} from './styled'

const DashboardCard = ({ data, ...restProps }) => {
  return (
    <MiniCard>

      <TitleContainer>
        <Title>
          {data.label}
        </Title>
      </TitleContainer>

      <ImageContainer>
        <CircleCounter data={data} {...restProps} />
      </ImageContainer>

      <ActionContainer>

        <Link onClick={() => navigate(get(data, 'pathLeft', '/servers'))}>
          <ActionButtonContainer>
            <ActionButton>
              +
            </ActionButton>
          </ActionButtonContainer>
        </Link>

        <Link onClick={() => navigate(get(data, 'pathRight', '/servers'))}>
          <ActionText>
            VIEW ALL
          </ActionText>
        </Link>

      </ActionContainer>
    </MiniCard >
  )
}

DashboardCard.propTypes = {
  data: PropTypes.shape({
    label: PropTypes.string.isRequired,
    counterTypes: PropTypes.array.isRequired
  }).isRequired,
}

export default DashboardCard

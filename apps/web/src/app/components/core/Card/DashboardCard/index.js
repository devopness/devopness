import React from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'
import { get } from 'lodash'
import Lottie from 'react-lottie'
import * as animationData from 'assets/images/test.json'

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
  console.log(data)
  const value = false
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: animationData,
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid slice'
    }
  }

  return (
    <MiniCard>

      <TitleContainer>
        <Title>
          {data.label}
        </Title>
      </TitleContainer>

      <ImageContainer>
        {value
          ? <CircleCounter data={data} {...restProps} />
          : <Lottie options={defaultOptions} height={'100%'} />
        }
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
  }),
}

export default DashboardCard

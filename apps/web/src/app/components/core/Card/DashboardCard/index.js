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

const DashboardCard = ({ data, isLoading, ...restProps }) => {
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: animationData,
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid meet'
    }
  }
  return (
    <MiniCard>

      <TitleContainer>
        <Title className='translate'>
          {data.label}
        </Title>
      </TitleContainer>

      <ImageContainer>
        {!isLoading
          ? <CircleCounter data={data} {...restProps} />
          : (
            <Lottie
              options={defaultOptions}
              style={{ height: '100px', width: '100px' }}
              isClickToPauseDisabled
            />)
        }
      </ImageContainer>

      <ActionContainer>

        <Link onClick={() => !isLoading && data && navigate(get(data, 'pathLeft', ''))}>
          <ActionButtonContainer>
            <ActionButton>
              +
            </ActionButton>
          </ActionButtonContainer>
        </Link>

        <Link onClick={() => !isLoading && data && navigate(get(data, 'pathRight', ''))}>
          <ActionText className='translate'>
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
    counterTypes: PropTypes.array
  }),
  isLoading: PropTypes.bool,
}

export default DashboardCard

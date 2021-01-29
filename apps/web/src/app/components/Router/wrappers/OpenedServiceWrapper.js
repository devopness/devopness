import React, { useEffect, memo } from 'react'
import PropTypes from 'prop-types'
import { navigate, useParams } from '@reach/router'

import Loader from 'app/components/core/Loader'

import { useServices } from '../../../../redux/services'

import OpenedProjectWrapper from './OpenedProjectWrapper'

const OpenedServiceWrapper = ({ children, components: Components }) => {
  const { serviceId } = useParams()
  const {
    openedService,
    fetchServiceById,
    resetServiceData
  } = useServices()

  if (serviceId && isNaN(serviceId)) {
    navigate('/404')
  }

  useEffect(() => {
    const debouncer = setTimeout(() => {
      fetchServiceById(serviceId)
    }, 500)

    return () => {
      resetServiceData()
      clearTimeout(debouncer)
    }
  }, [])

  if ((openedService.loading !== null) && !openedService.loading) {
    return (
      <OpenedProjectWrapper>
        {(!children) ? <Components path='/' /> : children}
      </OpenedProjectWrapper>
    )
  }
  return <Loader />
}

OpenedServiceWrapper.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.object,
    PropTypes.array,
    PropTypes.func,
  ]),
  components: PropTypes.oneOfType([
    PropTypes.object,
    PropTypes.array,
    PropTypes.func,
  ]),
}

export default memo(OpenedServiceWrapper)

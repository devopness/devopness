import React, { Fragment, useEffect } from 'react'
import { useParams } from '@reach/router'

import { useProjects } from '../../app/redux/projects'
import { useApplications } from '../../app/redux/applications'

const DeploymentsWrapper: React.FC = (props) => {
  const params = useParams()
  const { fetchProject } = useProjects()
  const { fetchApplication } = useApplications()

  useEffect(() => {
    params?.projectId && fetchProject(params.projectId)
    params?.applicationId && fetchApplication(params?.applicationId)
  }, [params?.projectId, params?.applicationId])

  return <Fragment>{props.children}</Fragment>
}

export default DeploymentsWrapper

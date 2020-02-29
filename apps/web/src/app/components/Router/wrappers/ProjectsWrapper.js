import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { useParams } from '@reach/router'
import { useProjects } from 'app/redux/projects'

const ProjectsWrapper = ({ children, components }) => {
  // Load and set Project state (openedProject)
  const { projectsList, selectProject } = useProjects()
  const params = useParams()
  const Components = components

  useEffect(() => {
    if (params && params.projectId && projectsList) {
      // set openedProject by URL
      const { index } = projectsList
        .map(({ id }, index) => ({ id: id.toString(), index }))
        .filter(({ id }) => id === params.projectId)[0]
      selectProject(index)
    }
  }, [])

  return (
    <div>
      {children ? null : <Components path='/' />}
      {children}
    </div>
  )
}

ProjectsWrapper.propTypes = {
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

export default ProjectsWrapper

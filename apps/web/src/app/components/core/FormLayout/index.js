import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { useProjects } from 'app/redux/projects'
import {
  Container,
  FormContainer,
  Content,
} from './styled'

const TaskForm = ({ children }) => {
  const { fetchProject, openedProject } = useProjects()

  useEffect(() => {
    return () => openedProject.id && fetchProject(openedProject.id)
  }, [])

  return (
    <Container>
      <FormContainer>
        <Content>

          {children}

        </Content>

      </FormContainer>

    </Container>

  )
}

TaskForm.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.string.isRequired,
    PropTypes.object.isRequired,
    PropTypes.array.isRequired,
    PropTypes.node.isRequired,
  ]).isRequired,
}

export default TaskForm

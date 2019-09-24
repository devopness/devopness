// GithubLogo SVG
import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub } from '@fortawesome/free-brands-svg-icons'

const Icon = (props) => (
  <div>
    <FontAwesomeIcon icon={faGithub} {...props} />
  </div>
)

export default Icon

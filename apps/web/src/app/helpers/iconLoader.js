import React from 'react'
import { FaAws } from 'react-icons/fa'

const iconLoader = (icon) => {
  switch (icon) {
    case 'aws': {
      return <FaAws />
    }
    default: {
      return <FaAws />
    }
  }
}

export default iconLoader

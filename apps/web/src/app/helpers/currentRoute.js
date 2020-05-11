const currentRoute = (routeName) => {
  switch (routeName) {
    case 'Environments': {
      return {
        stroke: '#FF8700',
        background: '#FFF6F0'
      }
    }
    case 'Servers': {
      return {
        stroke: '#0496F5',
        background: '#EBFAFB'
      }
    }
    case 'Applications': {
      return {
        stroke: '#786efd',
        background: '#f2f2fa'
      }
    }
    case 'SSH Keys': {
      return {
        stroke: '#F67771',
        background: '#FFF3F3'
      }
    }
    case 'Tasks': {
      return {
        stroke: '#A39015',
        background: '#F6F4E7'
      }
    }
    case 'Processes': {
      return {
        stroke: '#537E8C',
        background: '#EDF2F3'
      }
    }
    case 'Network': {
      return {
        stroke: '#F8BF4D',
        background: '#FFF9F0'
      }
    }

    default: {
      return {
        stroke: '#dfe6ff',
        background: '#FFF'
      }
    }
  }
}

export default currentRoute

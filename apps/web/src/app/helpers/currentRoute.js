const currentRoute = () => {
  if (location.pathname.includes('applications')) {
    return {
      stroke: '#786efd',
      background: '#f2f2fa'
    }
  } else if (location.pathname.includes('environments')) {
    return {
      stroke: '#FF8700',
      background: '#FFF6F0'
    }
  } else if (location.pathname.includes('servers')) {
    return {
      stroke: '#0496F5',
      background: '#EBFAFB'
    }
  } else if (location.pathname.includes('ssh-keys')) {
    return {
      stroke: '#F67771',
      background: '#FFF3F3'
    }
  } else if (location.pathname.includes('cron-jobs')) {
    return {
      stroke: '#A39015',
      background: '#F6F4E7'
    }
  } else if (location.pathname.includes('processes')) {
    return {
      stroke: '#537E8C',
      background: '#EDF2F3'
    }
  } else if (location.pathname.includes('network')) {
    return {
      stroke: '#F8BF4D',
      background: '#FFF9F0'
    }
  } else {
    return {
      stroke: '#dfe6ff',
      background: '#FFF'
    }
  }
}

export default currentRoute

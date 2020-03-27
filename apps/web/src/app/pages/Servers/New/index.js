import React, { useEffect } from 'react'

import { useServers } from 'app/redux/servers'

import New from 'app/components/Servers/New'

const ServerNew = () => {
  const { resetOpenedServer } = useServers()

  useEffect(() => {
    return resetOpenedServer
  }, [])

  return <New />
}

export default ServerNew

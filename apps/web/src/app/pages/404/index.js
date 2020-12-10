import React, { useState, useEffect } from 'react'
import { useAuth } from '../../../redux/auth'
import { useRoutes } from 'app/redux/routes'

const Page404 = () => {
  const { validateAuthKey, loading, isLogged } = useAuth()
  const { resetRoot } = useRoutes()
  const [isClean, setIsClean] = useState([false])

  useEffect(() => {
    if (!isClean) {
      resetRoot()
      validateAuthKey()
      setIsClean(true)
    }
  }, [isLogged, loading.authKey])

  return <div>404</div>
}

export default Page404

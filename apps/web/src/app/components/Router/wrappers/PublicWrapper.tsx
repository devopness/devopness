import React from 'react'
import { navigate } from '@reach/router'

import { useAuth } from '../../../../app/redux/auth'

const PublicWrapper: React.FC = (props) => {
  const { activeUserAccount } = useAuth()

  if (location.pathname.includes('/profile/confirm-subscription')) {
    const urlParams = new URLSearchParams(location.search)

    const userId = urlParams.get('user_id')
    const token = urlParams.get('token')
    const expires = urlParams.get('expires')
    const signature = urlParams.get('signature')

    if (userId && token && signature) {
      const activeUserAccountData = {
        userId: Number(userId),
        activationHash: token,
        expires: Number(expires),
        signature: signature?.replace('/', '')
      }

      activeUserAccount(activeUserAccountData)
    }

    navigate('/login/')
  }

  return (
    <React.Fragment>
      {props.children}
    </React.Fragment>
  )
}

export default PublicWrapper

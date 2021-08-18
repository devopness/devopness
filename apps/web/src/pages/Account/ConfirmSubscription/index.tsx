import React, { useEffect } from 'react'
import { Grid } from '@material-ui/core'

import Cover from '../../../components/Cover'
import { MainContainer, LoaderContainer } from './styled'

import { useAuth } from '../../../redux/auth'

import { getImageAssetURLFor } from '../../../helpers/assets'
import {
  // useLocation,
  navigate,
} from '@reach/router'
// import { SdkModels } from '@devopness/sdk-js'

const LOGIN_STARSHIP = getImageAssetURLFor('login_starship.gif')

const ConfirmSubscription: React.FC = (): JSX.Element => {
  const {
    // activeUserAccount,
    confirmSubscription,
  } = useAuth()
  // const location = useLocation()

  useEffect(function activateUseAccount() {
    /**
     * TODO: Does not work on SDK version 1.89
     */
    // const urlParams = new URLSearchParams(location.search)
    // const token = urlParams.get('token')
    // const expires = urlParams.get('expires')
    // const signature = urlParams.get('signature')
    // const activeUserAccountData = {
    //   userId: Number(userId),
    //   activationHash: token,
    //   expires: Number(expires),
    //   signature: signature?.replace('/', ''),
    // }
    // activeUserAccount(activeUserAccountData)
    navigate('/signin/')
  }, [])

  useEffect(
    function checkActivationStatus() {
      if (confirmSubscription.success || confirmSubscription.error) {
        /**
         * TODO: for now, Login component is handling the return from user activation,
         * but it would be better if we split responsability.
         */
        navigate('/signin/')
      }
    },
    [confirmSubscription.success, confirmSubscription.error]
  )

  return (
    <MainContainer>
      <Grid container spacing={0}>
        <Grid item lg={4} md={4} xs={12} sm={12}>
          <Cover backgroundColor="primary" logo="white">
            <img src={LOGIN_STARSHIP} alt="" className="starship" />
          </Cover>
        </Grid>
        <Grid item lg={8} md={8} xs={12} sm={12}>
          <LoaderContainer>Confirming subscription...</LoaderContainer>
        </Grid>
      </Grid>
    </MainContainer>
  )
}

export default ConfirmSubscription

import { useSelector, useDispatch } from 'react-redux'

import { SdkModels } from '@devopness/sdk-js'

import * as actionCreators from './constants'
import epics from './epics'
import reducer, { InitialStateCloudProvider, initialState } from './reducer'
import { InitialStateRoot } from 'src/redux/type'
import { Paginator } from 'src/services/types'

export { initialState, reducer, epics }

export const useCloudProviders = () => {
  const state = useSelector<InitialStateRoot, InitialStateCloudProvider>(
    (state) => state.cloudProviders
  )
  const dispatch = useDispatch()

  const actions = {
    addCredential: (
      cloudProviderCode: string,
      credentialCreate: SdkModels.CredentialCloudProviderCreate
    ) =>
      dispatch(
        actionCreators.addCredential({ cloudProviderCode, credentialCreate })
      ),

    fetchCredentials: (paginator?: Paginator<void>) =>
      dispatch(
        actionCreators.fetchCredentials({
          params: {
            paginator: {
              page: paginator?.page || 1,
              perPage: paginator?.perPage || 25,
            },
          },
        })
      ),

    fetchCredentialById: (credentialId: number) =>
      dispatch(
        actionCreators.fetchCredentialById({ params: { credentialId } })
      ),

    deleteCredentialById: (credentialId: number) =>
      dispatch(
        actionCreators.deleteCredentialById({ params: { credentialId } })
      ),

    // * Reset Opened Credential
    resetOpenedCredentialSuccess: () => {
      return dispatch(actionCreators.resetOpenedCredentialsSuccess())
    },

    resetOpenedCredentialError: () => {
      return dispatch(actionCreators.resetOpenedCredentialError())
    },

    resetOpenedCredentialData: () => {
      return dispatch(actionCreators.resetOpenedCredentialData())
    },
    // * Reset Credentials
    resetCredentialsSuccess: () => {
      return dispatch(actionCreators.resetCredentialsSuccess())
    },

    resetCredentialsError: () => {
      return dispatch(actionCreators.resetCredentialsError())
    },

    resetCredentialData: () => {
      return dispatch(actionCreators.resetCredentialData())
    },
  }

  return {
    ...state,
    ...actions,
  }
}

import { SdkModels } from '@devopness/sdk-js'
import { useSelector, useDispatch } from 'react-redux'
import { InitialStateRoot } from 'src/redux/type'
import reducer, { InitialStateCloudProvider, initialState } from './reducer'
import epics from './epics'
import * as actionCreators from './constants'
import { Paginator } from 'src/services/types'

export { initialState, reducer, epics }

export const useCloudProviders = () => {
  const state = useSelector<InitialStateRoot, InitialStateCloudProvider>(
    (state) => state.cloudProviders
  )
  const dispatch = useDispatch()

  const actions = {
    addCredential: (credentialCreate: SdkModels.CredentialCreate) => {
      return dispatch(actionCreators.addCredential({ credentialCreate }))
    },
    fetchCredentials: (paginator?: Paginator<void>) => {
      return dispatch(
        actionCreators.fetchCredentials({
          params: {
            paginator: {
              page: paginator?.page || 1,
              perPage: paginator?.perPage || 25,
            },
          },
        })
      )
    },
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

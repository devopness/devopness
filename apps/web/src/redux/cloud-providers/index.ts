import { SdkModels } from '@devopness/sdk-js'
import { useSelector, useDispatch } from 'react-redux'
import { InitialStateRoot } from 'src/redux/type'
import reducer, { InitialStateCloudProvider, initialState } from './reducer'
import epics from './epics'
import * as actionCreators from './constants'

export { initialState, reducer, epics }

export const useCloudProviders = () => {
  const state = useSelector<InitialStateRoot, InitialStateCloudProvider>(
    state => state.cloudProviders,
  )
  const dispatch = useDispatch()

  const actions = {
    addCredential: (credentialCreate: SdkModels.CredentialCreate) => {
      return dispatch(actionCreators.addCredential({ credentialCreate }))
    },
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

import { useSelector, useDispatch } from 'react-redux'

import { useNotificationWithEffect } from 'src/hooks/notification'
import * as actionCreators from './constants'

// Make easy to import all important ducks information
import reducer, { initialState } from './reducer'
import epics from './epics'

export {
  epics,
  reducer,
  initialState,
}

export const useSSHKeys = () => {
  const state = useSelector(state => state.sshKeys)
  const { sshKeys } = state

  const getParameter = (entryPoint) => {
    const href = window.location.href
    const matchId = href.match(`${entryPoint}`)
    const splitedMatch = matchId ? matchId[0].split('/') : []

    return splitedMatch[splitedMatch.length - 1]
  }

  const projectId = getParameter('/projects/[0-9]+')

  const dispatch = useDispatch()
  const actions = {
    addSSHKeys: data => dispatch(actionCreators.addSSHKeys({ data, projectId: projectId })),
    fetchSSHKeysByProjectId: data => dispatch(actionCreators.fetchSSHKeysByProjectId({ data, projectId: projectId })),
    fetchSSHKeysById: sshKeyId => dispatch(actionCreators.fetchSSHKeysById({ sshKeyId })),
    deleteSSHKeys: keyId => dispatch(actionCreators.deleteSSHKeys(keyId)),
    resetSSHKeysData: () => dispatch(actionCreators.resetSSHKeysData()),
    resetSSHKeysDone: () => dispatch(actionCreators.resetSSHKeysDone()),
    resetSSHKeysError: () => dispatch(actionCreators.resetSSHKeysError()),
    resetOpenedSSHKeyData: () => dispatch(actionCreators.resetOpenedSSHKeyData()),
    resetOpenedSSHKeyDone: () => dispatch(actionCreators.resetOpenedSSHKeyDone()),
    resetOpenedSSHKeyError: () => dispatch(actionCreators.resetOpenedSSHKeyError()),
  }
  useNotificationWithEffect(() => actions.resetSSHKeysDone(), sshKeys.success, 'success')

  return {
    ...state,
    ...actions,
  }
}

import { useSelector, useDispatch } from 'react-redux'

import { useNotificationWithEffect } from 'app/hooks/notification'
import * as actionCreators from './constants'

// Make easy to import all important ducks information
import reducer, { initialState } from './reducer'
import epics from './epics'

export {
  epics,
  reducer,
  initialState,
}

// Setup redux hook
export const useSSHKeys = () => {
  const state = useSelector(state => state.sshKeys) // select duck from store
  const getParameter = (entryPoint) => {
    const href = window.location.href
    const matchId = href.match(`${entryPoint}`)
    const splitedMatch = matchId ? matchId[0].split('/') : []

    return splitedMatch[splitedMatch.length - 1]
  }

  const projectId = getParameter('/projects/[0-9]+')

  const { sshKeys } = state

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    setSSHKeys: sshKeys => dispatch(actionCreators.setSSHKeys(sshKeys)),
    addSSHKeys: data => dispatch(actionCreators.addSSHKeys({ data, projectId: projectId })),
    fetchSSHKeysByProjectId: data => dispatch(actionCreators.fetchSSHKeysByProjectId({ data, projectId: projectId })),
    fetchSSHKeysById: sshKeyId => dispatch(actionCreators.fetchSSHKeysById({ sshKeyId })),
    deleteSSHKeys: keyId => dispatch(actionCreators.deleteSSHKeys(keyId)),
    resetSSHKeysError: data => dispatch(actionCreators.resetSSHKeysError({ data })),
    resetSSHKeysSuccess: data => dispatch(actionCreators.resetSSHKeysSuccess({ data })),
    resetSSHKeysData: () => dispatch(actionCreators.resetSSHKeysData()),
  }
  useNotificationWithEffect(() => actions.resetSSHKeysSuccess(), sshKeys.success, 'success')

  return {
    ...state,
    ...actions,
  }
}

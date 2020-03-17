import { useSelector, useDispatch } from 'react-redux'
import { useProjects } from 'app/redux/projects'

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
  const { openedProject } = useProjects()

  const { sshKeys } = state

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    setSSHKeys: sshKeys => {
      console.log('setSSHKeyCalled!')
      console.log('sshKeys')
      console.log(sshKeys)

      return dispatch(actionCreators.setSSHKeys(sshKeys))
    },
    addSSHKeys: data => dispatch(actionCreators.addSSHKeys({ data, projectId: openedProject.id })),
    fetchSSHKeys: data => dispatch(actionCreators.fetchSSHKeys({ data, projectId: openedProject.id })),
    deleteSSHKeys: keyId => dispatch(actionCreators.deleteSSHKeys(keyId)),
    resetSSHKeysError: data => dispatch(actionCreators.resetSSHKeysError({ data })),
    resetSSHKeysSuccess: data => dispatch(actionCreators.resetSSHKeysSuccess({ data })),
  }

  useNotificationWithEffect(() => actions.resetSSHKeysError(), sshKeys.error)
  useNotificationWithEffect(() => actions.resetSSHKeysSuccess(), sshKeys.success, 'success')

  return {
    ...state,
    ...actions,
  }
}

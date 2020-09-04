/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'

export const initialState = {
  sshKeys: {
    data: null,
    error: null,
    success: null,
    loading: true,
  },
  openedSSHKey: {
    data: null,
  }
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.SET_SSH_KEYS:
      return {
        sshKeys: {
          ...state.sshKeys,
          data: action.payload,
        },
        openedSSHKey: {
          ...state.openedSSHKey
        }
      }
    case actions.ADD_SSH_KEYS:
    case actions.FETCH_SSH_KEYS_BY_PROJECT_ID:
    case actions.FETCH_SSH_KEYS_BY_ID:
    case actions.DELETE_SSH_KEYS:
      return {
        sshKeys: {
          ...state.sshKeys,
          loading: true,
        },
        openedSSHKey: {
          ...state.openedSSHKey
        }
      }

    case actions.ADD_SSH_KEYS_ERROR:
    case actions.FETCH_SSH_KEYS_BY_PROJECT_ID_ERROR:
    case actions.FETCH_SSH_KEYS_BY_ID_ERROR:
    case actions.DELETE_SSH_KEYS_ERROR:
      return {
        sshKeys: {
          ...state.sshKeys,
          error: action.payload,
          loading: false,
        },
        openedSSHKey: {
          ...state.openedSSHKey
        }
      }

    case actions.FETCH_SSH_KEYS_BY_PROJECT_ID_DONE:
      return {
        sshKeys: {
          ...state.sshKeys,
          data: action.payload,
          loading: false,
        },
        openedSSHKey: {
          ...state.openedSSHKey
        }
      }

    case actions.FETCH_SSH_KEYS_BY_ID_DONE:
      return {
        sshKeys: {
          ...state.sshKeys,
          loading: false,
        },
        openedSSHKey: {
          data: action.payload,
        }
      }

    case actions.DELETE_SSH_KEYS_DONE:
      return {
        sshKeys: {
          ...state.sshKeys,
          data: state.sshKeys.data
            ?.filter(ssh => {
              return ssh.id !== action.payload
            }),
          loading: false,
          success: 'Key successfully deleted'
        },
        openedSSHKey: {
          ...state.openedSSHKey
        }
      }

    case actions.ADD_SSH_KEYS_DONE:
      return {
        sshKeys: {
          ...state.sshKeys,
          loading: false,
          success: 'Adding new key, please wait',
        },
        openedSSHKey: {
          ...state.openedSSHKey
        }
      }

    case actions.RESET_SSH_KEYS_ERROR:
      return {
        sshKeys: {
          ...state.sshKeys,
          error: null,
        },
        openedSSHKey: {
          ...state.openedSSHKey
        }
      }

    case actions.RESET_SSH_KEYS_SUCCESS:
      return {
        sshKeys: {
          ...state.sshKeys,
          success: null,
        },
        openedSSHKey: {
          ...state.openedSSHKey
        }
      }

    case actions.RESET_SSH_KEYS_DATA:
      return {
        sshKeys: {
          data: null,
          error: null,
          success: null,
          loading: true,
        },
        openedSSHKey: {
          data: null,
        }
      }

    default:
      return state
  }
}

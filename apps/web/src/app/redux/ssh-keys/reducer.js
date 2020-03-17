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
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.SET_SSH_KEYS:
      return {
        sshKeys: {
          ...state.sshKeys,
          data: action.payload,
        }
      }
    case actions.ADD_SSH_KEYS:
    case actions.FETCH_SSH_KEYS:
    case actions.DELETE_SSH_KEYS:
      return {
        sshKeys: {
          ...state.sshKeys,
          loading: true,
        }
      }

    case actions.ADD_SSH_KEYS_ERROR:
    case actions.FETCH_SSH_KEYS_ERROR:
    case actions.DELETE_SSH_KEYS_ERROR:
      return {
        sshKeys: {
          ...state.sshKeys,
          error: action.payload,
          loading: false,
        }
      }

    case actions.FETCH_SSH_KEYS_DONE:
      return {
        sshKeys: {
          ...state.sshKeys,
          data: action.payload,
          loading: false,
        }
      }

    case actions.DELETE_SSH_KEYS_DONE:
      return {
        sshKeys: {
          ...state.sshKeys,
          data: state.sshKeys.data
            .filter(ssh => ssh.id !== action.payload),
          loading: false,
          success: 'Key successfully deleted'
        }
      }

    case actions.ADD_SSH_KEYS_DONE:
      return {
        sshKeys: {
          ...state.sshKeys,
          data: [
            ...state.sshKeys.data,
            action.payload,
          ],
          loading: false,
          success: 'Adding new key, please wait',
        }
      }

    case actions.RESET_SSH_KEYS_ERROR:
      return {
        sshKeys: {
          ...state.sshKeys,
          error: null,
        }
      }

    case actions.RESET_SSH_KEYS_SUCCESS:
      return {
        sshKeys: {
          ...state.sshKeys,
          success: null,
        }
      }

    default:
      return state
  }
}

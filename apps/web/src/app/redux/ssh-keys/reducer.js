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
    loading: false,
  },
  openedSSHKey: {
    data: null,
    error: null,
    success: null,
    loading: false,
  },
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.FETCH_SSH_KEYS_BY_PROJECT_ID:
    case actions.FETCH_LIST_ENVIRONMENT_SSH_KEYS:
      return {
        ...state,
        sshKeys: {
          ...state.sshKeys,
          loading: true,
        },
      }

    case actions.FETCH_SSH_KEYS_BY_PROJECT_ID_ERROR:
    case actions.FETCH_LIST_ENVIRONMENT_SSH_KEYS_ERROR:
      return {
        ...state,
        sshKeys: {
          ...state.sshKeys,
          error: action.payload,
          loading: false,
        },
      }

    case actions.FETCH_SSH_KEYS_BY_PROJECT_ID_DONE:
    case actions.FETCH_LIST_ENVIRONMENT_SSH_KEYS_DONE:
      return {
        ...state,
        sshKeys: {
          ...state.sshKeys,
          data: action.payload.data,
          loading: false,
        },
      }

    case actions.FETCH_SSH_KEYS_BY_ID:
      return {
        ...state,
        openedSSHKey: {
          ...state.openedSSHKey,
          loading: true,
        },
      }

    case actions.FETCH_SSH_KEYS_BY_ID_ERROR:
      return {
        ...state,
        openedSSHKey: {
          ...state.openedSSHKey,
          error: action.payload,
          loading: false,
        },
      }

    case actions.FETCH_SSH_KEYS_BY_ID_DONE:
      return {
        ...state,
        openedSSHKey: {
          data: action.payload.data,
          loading: false,
        },
      }

    case actions.ADD_SSH_KEYS:
      return {
        ...state,
        sshKeys: {
          ...state.sshKeys,
          loading: true,
        },
      }

    case actions.ADD_SSH_KEYS_DONE:
      return {
        ...state,
        sshKeys: {
          ...state.sshKeys,
          actionId: action.payload.actionId,
          success: 'Adding new key, please wait.',
          loading: false,
        },
      }

    case actions.ADD_SSH_KEYS_ERROR:
      return {
        ...state,
        sshKeys: {
          ...state.sshKeys,
          error: action.payload,
          loading: false,
        },
      }

    case actions.DELETE_SSH_KEYS:
      return {
        ...state,
        sshKeys: {
          ...state.sshKeys,
          loading: true,
        },
      }

    case actions.DELETE_SSH_KEYS_ERROR:
      return {
        ...state,
        sshKeys: {
          ...state.sshKeys,
          error: action.payload,
          loading: false,
        },
      }

    case actions.DELETE_SSH_KEYS_DONE:
      return {
        ...state,
        sshKeys: {
          ...state.sshKeys,
          actionId: action.payload.actionId,
          success: 'Removing SSH key, please wait.',
          loading: false,
        },
      }

    case actions.UPDATE_SSH_KEYS:
      return {
        ...state,
        sshKeys: {
          ...state.sshKeys,
          loading: true,
        },
      }

    case actions.UPDATE_SSH_KEYS_ERROR:
      return {
        ...state,
        sshKeys: {
          ...state.sshKeys,
          error: action.payload,
          loading: false,
        },
      }

    case actions.UPDATE_SSH_KEYS_DONE:
      return {
        ...state,
        sshKeys: {
          ...state.sshKeys,
          actionId: action.payload.actionId,
          success: 'Updating SSH key, please wait.',
          loading: false,
        },
      }

    case actions.RESET_SSH_KEYS_DONE:
      return {
        ...state,
        sshKeys: {
          ...state.sshKeys,
          success: null,
        },
      }

    case actions.RESET_SSH_KEYS_ERROR:
      return {
        ...state,
        sshKeys: {
          ...state.sshKeys,
          error: null,
        },
      }

    case actions.RESET_SSH_KEYS_DATA:
      return {
        ...state,
        sshKeys: initialState.sshKeys,
      }

    case actions.RESET_OPENED_SSH_KEY_DONE:
      return {
        ...state,
        openedSSHKey: {
          ...state.openedSSHKey,
          success: null,
        },
      }

    case actions.RESET_OPENED_SSH_KEY_ERROR:
      return {
        ...state,
        openedSSHKey: {
          ...state.openedSSHKey,
          error: null,
        },
      }

    case actions.RESET_OPENED_SSH_KEY_DATA:
      return {
        ...state,
        openedSSHKey: initialState.openedSSHKey,
      }

    default:
      return state
  }
}

/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import { hasRefreshCookie } from '../../helpers/cookie'
import { CreateActionProps } from '../../helpers/redux'
import { GenericData } from '../type'
import * as actions from './constants'

export enum LogoutType {
  UserInitiated = 'initiatedByUser',
  TokenExpired = 'tokenExpired',
}

export interface InitialStateAuth {
  isLogged: boolean

  previousLogoutType?: LogoutType
  signupDone: boolean
  loading: {
    authKey: boolean
  }
  paymentRequired: {
    isPaymentRequired: boolean
  }
  errorResponse?: any
  passwordResetLink: GenericData<any>
  resetPassword: GenericData<any>
  activeUserAccount: GenericData<any>
}

export const initialState: InitialStateAuth = {
  isLogged: Boolean(hasRefreshCookie()),
  previousLogoutType: undefined,
  signupDone: false,
  paymentRequired: {
    isPaymentRequired: false,
  },
  loading: {
    authKey: false,
  },
  errorResponse: null,
  passwordResetLink: {
    data: null,
    loading: false,
    success: null,
    error: null,
  },
  resetPassword: {
    data: null,
    loading: false,
    success: null,
    error: null,
  },
  activeUserAccount: {
    data: null,
    loading: false,
    success: null,
    error: null,
  },
}

export default (
  state: InitialStateAuth = initialState,
  action: CreateActionProps
) => {
  switch (action.type) {
    case actions.LOGIN:
    case actions.LOGOUT:
    case actions.SIGN_UP:
      return {
        ...state,
        loading: {
          authKey: true,
        },
      }

    case actions.SET_IS_LOGGED:
      return {
        ...(action.payload ? state : initialState),
        isLogged: action.payload.isLogged,
        previousLogoutType: action.payload.logoutType,
        loading: {
          authKey: false,
        },
      }

    case actions.SET_ERRORS:
      return {
        ...state,
        errorResponse: action.payload,
        loading: {
          ...state.loading,
          authKey: false,
        },
      }

    case actions.RESET_ERRORS:
      return {
        ...state,
        errorResponse: initialState.errorResponse,
      }

    case actions.SET_SIGNUP_DONE:
      return {
        ...state,
        signupDone: action.payload,
        loading: {
          authKey: false,
        },
      }

    case actions.SEND_PASSWORD_RESET_LINK:
      return {
        ...state,
        passwordResetLink: {
          ...state.passwordResetLink,
          loading: true,
        },
      }

    case actions.SEND_PASSWORD_RESET_LINK_DONE:
      return {
        ...state,
        passwordResetLink: {
          ...state.passwordResetLink,
          success: action.payload,
          loading: false,
        },
      }

    case actions.SEND_PASSWORD_RESET_LINK_ERROR:
      return {
        ...state,
        passwordResetLink: {
          ...state.passwordResetLink,
          error: action.payload,
          loading: false,
        },
      }

    case actions.RESET_SEND_PASSWORD_RESET_LINK_ERROR:
      return {
        ...state,
        passwordResetLink: {
          ...state.passwordResetLink,
          error: initialState.passwordResetLink.error,
        },
      }

    case actions.RESET_SEND_PASSWORD_RESET_LINK_SUCCESS:
      return {
        ...state,
        passwordResetLink: {
          ...state.passwordResetLink,
          success: initialState.passwordResetLink.success,
        },
      }

    case actions.RESET_USER_PASSWORD:
      return {
        ...state,
        resetPassword: {
          ...state.resetPassword,
          loading: true,
        },
      }

    case actions.RESET_USER_PASSWORD_DONE:
      return {
        ...state,
        resetPassword: {
          ...state.resetPassword,
          success: action.payload,
          loading: false,
        },
      }

    case actions.RESET_USER_PASSWORD_ERROR:
      return {
        ...state,
        resetPassword: {
          ...state.resetPassword,
          error: action.payload,
          loading: false,
        },
      }

    case actions.ACTIVATE_USER_ACCOUNT:
      return {
        ...state,
        activeUserAccount: {
          ...state.activeUserAccount,
          loading: true,
        },
      }

    case actions.ACTIVATE_USER_ACCOUNT_DONE:
      return {
        ...state,
        activeUserAccount: {
          ...state.activeUserAccount,
          loading: false,
          success: 'Access credentials updated.',
        },
      }

    case actions.ACTIVATE_USER_ACCOUNT_ERROR:
      return {
        ...state,
        activeUserAccount: {
          ...state.activeUserAccount,
          loading: false,
          error: action.payload,
        },
      }

    case actions.RESET_ACTIVATE_USER_ACCOUNT_DATA:
      return {
        ...state,
        activeUserAccount: state.activeUserAccount,
      }
    case actions.PAYMENT_REQUIRED:
      return {
        ...state,
        paymentRequired: {
          isPaymentRequired: action.payload.isPaymentRequired,
        },
      }

    default:
      return state
  }
}

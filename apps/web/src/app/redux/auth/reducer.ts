/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'

export interface InitialState {
  isLogged: boolean;
  signupDone: boolean;
  loading: {
    authKey: boolean
  }
  errorResponse?: any;
  passwordResetLink: {
    loading: boolean;
    success?: Record<string, any> | null;
    error: Record<string, any> | null;
  },
  resetPassword: {
    loading: boolean;
    success: Record<string, any> | null;
    error: Record<string, any> | null;
  },
  confirmSubscription: {
    loading: boolean;
    success: Record<string, any> | null;
    error: Record<string, any> | null;
  },
}

export interface ActionProps {
  type: string;
  payload?: any;
}

export const initialState: InitialState = {
  isLogged: false,
  signupDone: false,
  loading: {
    authKey: true
  },
  errorResponse: null,
  passwordResetLink: {
    loading: false,
    success: null,
    error: null,
  },
  resetPassword: {
    loading: false,
    success: null,
    error: null,
  },
  confirmSubscription: {
    loading: false,
    success: null,
    error: null,
  }
}

export default (state = initialState, action: ActionProps) => {
  switch (action.type) {
    case actions.LOGIN:
    case actions.LOGOUT:
    case actions.SIGN_UP:
    case actions.VALIDATE_AUTH_KEY:
      return {
        ...state,
        loading: {
          ...state.loading,
          authKey: true,
        },
      }

    case actions.SET_IS_LOGGED:
      return {
        ...(action.payload ? state : initialState),
        isLogged: action.payload,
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
          ...state.loading,
          authKey: false,
        },
      }

    case actions.SEND_PASSWORD_RESET_LINK:
      return {
        ...state,
        passwordResetLink: {
          ...state.passwordResetLink,
          loading: true
        }
      }

    case actions.SEND_PASSWORD_RESET_LINK_DONE:
      return {
        ...state,
        passwordResetLink: {
          ...state.passwordResetLink,
          success: action.payload,
          loading: false
        }
      }

    case actions.SEND_PASSWORD_RESET_LINK_ERROR:
      return {
        ...state,
        passwordResetLink: {
          ...state.passwordResetLink,
          error: action.payload,
          loading: false
        }
      }

    case actions.RESET_SEND_PASSWORD_RESET_LINK_ERROR:
      return {
        ...state,
        passwordResetLink: {
          ...state.passwordResetLink,
          error: initialState.passwordResetLink.error
        }
      }

    case actions.RESET_SEND_PASSWORD_RESET_LINK_SUCCESS:
      return {
        ...state,
        passwordResetLink: {
          ...state.passwordResetLink,
          success: initialState.passwordResetLink.success
        }
      }

    case actions.RESET_USER_PASSWORD:
      return {
        ...state,
        resetPassword: {
          ...state.resetPassword,
          loading: true
        }
      }

    case actions.RESET_USER_PASSWORD_DONE:
      return {
        ...state,
        resetPassword: {
          ...state.resetPassword,
          success: action.payload,
          loading: false
        }
      }

    case actions.RESET_USER_PASSWORD_ERROR:
      return {
        ...state,
        resetPassword: {
          ...state.resetPassword,
          error: action.payload,
          loading: false
        }
      }

    case actions.ACTIVE_USER_ACCOUNT:
      return {
        ...state,
        confirmSubscription: {
          ...state.confirmSubscription,
          loading: true,
        }
      }

    case actions.ACTIVE_USER_ACCOUNT_ERROR:
      return {
        ...state,
        confirmSubscription: {
          ...state.confirmSubscription,
          loading: false,
          error: action.payload,
        }
      }

    case actions.ACTIVE_USER_ACCOUNT_DONE:
      return {
        ...state,
        confirmSubscription: {
          ...state.confirmSubscription,
          loading: false,
          success: {
            message: 'Your activation was sucessful and you may now sign in at any time!',
            ...action.payload,
          },
        }
      }

    default:
      return state
  }
}

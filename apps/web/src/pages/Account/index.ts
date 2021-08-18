import { lazy } from 'react'

const Login = lazy(() => import('./Login'))
const SignUp = lazy(() => import('./SignUp'))
const ForgotPassword = lazy(() => import('./ForgotPassword'))
const AccountVerify = lazy(() => import('./AccountVerify'))

export default {
  Login,
  SignUp,
  ForgotPassword,
  AccountVerify,
}

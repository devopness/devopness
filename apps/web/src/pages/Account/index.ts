import { lazy } from 'react'

const Login = lazy(() => import('./Login'))
const SignUp = lazy(() => import('./SignUp'))
const ForgotPassword = lazy(() => import('./ForgotPassword'))
const ResetPassword = lazy(() => import('./ResetPassword'))

export default {
  Login,
  SignUp,
  ForgotPassword,
  ResetPassword,
}

import { SignUp as ClerkSignUp } from '@clerk/clerk-react'
import { Link } from '@tanstack/react-router'
import { AuthCover } from 'src/components/AuthCover'

import { SignupConsent } from './SignupConsent'
import { FormBlock, FormContent, Main } from './styled'

function Signup() {
  return (
    <Main>
      <AuthCover page="signup" />

      <FormBlock>
        <FormContent>
          <Link
            className="auth-switch"
            to="/signin"
          >
            Sign in
          </Link>
          <SignupConsent>
            <ClerkSignUp
              signInUrl="/signin"
              fallbackRedirectUrl="/"
            />
          </SignupConsent>
        </FormContent>
      </FormBlock>
    </Main>
  )
}

export { Signup }

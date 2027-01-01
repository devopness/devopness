import { SignUp as ClerkSignUp } from '@clerk/clerk-react'
import { AuthCover } from 'src/components/AuthCover'

import { SignupConsent } from './SignupConsent'
import { FormBlock, FormContent, Main } from './styled'

function Signup() {
  return (
    <Main>
      <AuthCover page="signup" />

      <FormBlock>
        <FormContent>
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

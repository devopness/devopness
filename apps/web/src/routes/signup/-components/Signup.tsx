import { SignUp as ClerkSignUp } from '@clerk/clerk-react'
import { Cover } from '@devopness/ui-react'

import { DeploySteps } from './DeploySteps'
import { SignupConsent } from './SignupConsent'
import { CoverBlock, FormBlock, FormContent, Main } from './styled'

function Signup() {
  return (
    <Main>
      <CoverBlock>
        <Cover
          logo="colored"
          minWidth="1024px"
          backgroundColor="white"
        >
          <DeploySteps />
        </Cover>
      </CoverBlock>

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

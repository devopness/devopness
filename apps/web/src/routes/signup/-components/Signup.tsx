import { SignUp as ClerkSignUp } from '@clerk/clerk-react'
import { Cover } from '@devopness/ui-react'
import { Link } from '@tanstack/react-router'
import { getAssetURLFor } from 'src/helpers/assets'

import { SignupConsent } from './SignupConsent'
import { CoverBlock, FormBlock, FormContent, Main } from './styled'

const GIF_SIGN_UP = getAssetURLFor('images/signup_devopness_original-min.gif')

function Signup() {
  return (
    <Main>
      <CoverBlock>
        <Cover logo="colored">
          <img
            src={GIF_SIGN_UP}
            className="starship"
            alt=""
          />
        </Cover>
      </CoverBlock>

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

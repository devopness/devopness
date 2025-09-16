import { SignUp as ClerkSignUp } from '@clerk/clerk-react'
import { Cover } from '@devopness/ui-react'

import { Main, CoverBlock, FormBlock, FormContent } from './styled'
import { getAssetURLFor } from 'src/helpers/assets'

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
          <ClerkSignUp
            signInUrl="/signin"
            fallbackRedirectUrl="/"
          />
        </FormContent>
      </FormBlock>
    </Main>
  )
}

export default Signup

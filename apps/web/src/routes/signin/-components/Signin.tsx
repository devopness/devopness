import { SignIn as ClerkSignIn } from '@clerk/clerk-react'
import { Cover } from '@devopness/ui-react'
import { Link } from '@tanstack/react-router'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getCookie } from 'src/helpers/cookie'

import { CoverBlock, FormBlock, FormContent, Main } from './styled'

const LOGIN_STARSHIP = getImageAssetURLFor('login_starship.gif')

function Signin() {
  return (
    <Main>
      <CoverBlock>
        <Cover
          backgroundColor="purple.800"
          logo="white"
        >
          <img
            src={LOGIN_STARSHIP}
            className="starship"
            alt=""
          />
        </Cover>
      </CoverBlock>

      <FormBlock>
        <FormContent>
          <Link
            className="auth-switch"
            to="/signup"
          >
            Create an account
          </Link>
          <ClerkSignIn
            signUpUrl="/signup/"
            fallbackRedirectUrl={getCookie('redirect_path') || '/'}
          />
        </FormContent>
      </FormBlock>
    </Main>
  )
}

export { Signin }

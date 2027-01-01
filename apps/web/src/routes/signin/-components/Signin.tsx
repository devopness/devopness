import { SignIn as ClerkSignIn } from '@clerk/clerk-react'
import { Link } from '@tanstack/react-router'
import { AuthCover } from 'src/components/AuthCover'
import { getCookie } from 'src/helpers/cookie'

import { FormBlock, FormContent, Main } from './styled'

function Signin() {
  return (
    <Main>
      <AuthCover page="signin" />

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

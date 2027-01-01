import { SignIn as ClerkSignIn } from '@clerk/clerk-react'
import { AuthCover } from 'src/components/AuthCover'
import { getCookie } from 'src/helpers/cookie'

import { FormBlock, FormContent, Main } from './styled'

function Signin() {
  return (
    <Main>
      <AuthCover page="signin" />

      <FormBlock>
        <FormContent>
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

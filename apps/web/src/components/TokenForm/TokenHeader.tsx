import { FormText, Illustration } from '@devopness/ui-react'
import NavigationLink from '@components/NavigationLink'
import { getImageAssetURLFor } from 'src/helpers/assets'

import { Img } from './styled'
import type { TokenKind, TokenMode } from '.'

const tokenImage = getImageAssetURLFor('add-project-image.png')

function TokenHeader({ kind, mode }: { kind: TokenKind; mode: TokenMode }) {
  const isAdd = mode === 'add'
  const isProjectToken = kind === 'api-token'

  return (
    <>
      <FormText
        title={
          isAdd
            ? isProjectToken
              ? 'Add a Project API Token to authenticate on Devopness API'
              : 'Add a Personal Access Token to authenticate on Devopness API'
            : isProjectToken
              ? 'Rotate a Project API Token'
              : 'Rotate a Personal Access Token'
        }
        subTitle={
          isAdd ? (
            isProjectToken ? (
              <>
                API Tokens are used to manage resources using Devopness API and
                SDKs. A project API Token is a secure way to use our API,
                restricting the token scope to a single project. If you want to
                generate a token that has full access to all your projects and
                projects on which you are invited as a team member, please use a{' '}
                <NavigationLink to="/profile/personal-access-tokens/add">
                  Personal Access Token
                </NavigationLink>
                .
              </>
            ) : (
              <>
                Personal Access Tokens let you use the Devopness API and SDKs to
                manage all your projects (and projects to which you are invited
                to as a team member). Need a token with scope limited to just
                one project? Go to the project's settings and use the{' '}
                <NavigationLink
                  to={`${import.meta.env.VITE_DEVOPNESS_URL_DOCS}/tokens/project-api-token`}
                  isExternalUrl
                >
                  Project API Token
                </NavigationLink>
              </>
            )
          ) : (
            <>
              Rotating this token generates a new secret and invalidates the old
              one immediately. The name
              {isProjectToken ? ' and role stay' : ' stays'} the same; choose a
              new expiration date and copy the new token string when it appears.
            </>
          )
        }
      />
      <Illustration>
        <Img src={tokenImage} />
      </Illustration>
    </>
  )
}

export { TokenHeader }

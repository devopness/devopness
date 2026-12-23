import type { ReactNode } from 'react'
import { FormText, Illustration } from '@devopness/ui-react'
import NavigationLink from '@components/NavigationLink'
import { getImageAssetURLFor } from 'src/helpers/assets'

import { Img } from './styled'
import type { TokenKind, TokenMode } from '.'

const tokenImage = getImageAssetURLFor('add-project-image.png')

const PAT_ADD_SUBTITLE = (
  <>
    Personal Access Tokens let you use the Devopness API and SDKs to manage all
    your projects (and projects to which you are invited to as a team member).
    Need a token with scope limited to just one project? Go to the project's
    settings and use the{' '}
    <NavigationLink
      to={`${import.meta.env.VITE_DEVOPNESS_URL_DOCS}/tokens/project-api-token`}
      isExternalUrl
    >
      Project API Token
    </NavigationLink>
  </>
)

const PROJECT_ADD_SUBTITLE = (
  <>
    API Tokens are used to manage resources using Devopness API and SDKs. A
    project API Token is a secure way to use our API, restricting the token
    scope to a single project. If you want to generate a token that has full
    access to all your projects and projects on which you are invited as a team
    member, please use a{' '}
    <NavigationLink to="/profile/personal-access-tokens/add">
      Personal Access Token
    </NavigationLink>
    .
  </>
)

const ROTATE_SUBTITLE =
  'Rotating this token generates a new secret and invalidates the old one immediately. The name and role of a project API token stay the same; choose a new expiration date and copy the new token string when it appears.'

const PAT_ROTATE_SUBTITLE =
  'Rotating this token generates a new secret and invalidates the old one immediately. The name stays the same; choose a new expiration date and copy the new token string when it appears.'

const HEADER_CONTENT: Record<
  TokenKind,
  Record<TokenMode, { title: string; subTitle: ReactNode }>
> = {
  'personal-access-token': {
    add: {
      title: 'Add a Personal Access Token to authenticate on Devopness API',
      subTitle: PAT_ADD_SUBTITLE,
    },
    rotate: {
      title: 'Rotate a Personal Access Token',
      subTitle: PAT_ROTATE_SUBTITLE,
    },
  },
  'project-api-token': {
    add: {
      title: 'Add a Project API Token to authenticate on Devopness API',
      subTitle: PROJECT_ADD_SUBTITLE,
    },
    rotate: {
      title: 'Rotate a Project API Token',
      subTitle: ROTATE_SUBTITLE,
    },
  },
}

interface TokenHeaderProps {
  /** Kind of token being created or rotated. */
  kind: TokenKind
  /** Whether the header belongs to the add or rotate screen. */
  mode: TokenMode
}

/** Title, subtitle, and illustration shared by the token Add and Rotate forms. */
function TokenHeader({ kind, mode }: TokenHeaderProps) {
  const { title, subTitle } = HEADER_CONTENT[kind][mode]

  return (
    <>
      <FormText
        title={title}
        subTitle={subTitle}
      />
      <Illustration>
        <Img src={tokenImage} />
      </Illustration>
    </>
  )
}

export { TokenHeader }

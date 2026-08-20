import { FormText as Text } from '@devopness/ui-react'
import { Illustration } from '@components/Forms'
import NavigationLink from '@components/NavigationLink'
import { getImageAssetURLFor } from 'src/helpers/assets'

import { Img } from './styled'

const tokenImage = getImageAssetURLFor('add-project-image.png')

function TokenHeader() {
  return (
    <>
      <Text
        title="Add a Project API Token to authenticate on Devopness API"
        subTitle={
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
        }
      />
      <Illustration>
        <Img src={tokenImage} />
      </Illustration>
    </>
  )
}

export { TokenHeader }

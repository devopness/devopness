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
        title="Add a Personal Access Token to authenticate on Devopness API"
        subTitle={
          <>
            Personal Access Tokens let you use the Devopness API and SDKs to
            manage all your projects (and projects to which you are invited to
            as a team member). Need a token with scope limited to just one
            project? Go to the project's settings and use the{' '}
            <NavigationLink
              to={`${import.meta.env.VITE_DEVOPNESS_URL_DOCS}/tokens/project-api-token`}
              isExternalUrl
            >
              Project API Token
            </NavigationLink>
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

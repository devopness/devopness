import { Img } from './styled'
import { Text, Illustration } from 'src/components/Forms'
import NavigationLink from 'src/components/NavigationLink'
import { getImageAssetURLFor } from 'src/helpers/assets'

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

import { Img } from './styled'
import { Text, Illustration } from 'src/components/Forms'
import { getImageAssetURLFor } from 'src/helpers/assets'

const tokenImage = getImageAssetURLFor('add-project-image.png')

function TokenHeader() {
  return (
    <>
      <Text
        title="Manage your resources with an API Token"
        subTitle={
          <>
            API Tokens are used to manage resources using Devopness API and
            SDKs. A project API Token is a secure way to use our API,
            restricting the token scope to a single project.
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

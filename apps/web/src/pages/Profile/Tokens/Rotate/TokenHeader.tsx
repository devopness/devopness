import { Illustration, Text } from '@components/Forms'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { Img } from 'src/pages/Profile/Tokens/Rotate/styled'

const tokenImage = getImageAssetURLFor('add-project-image.png')

function TokenHeader() {
  return (
    <>
      <Text
        title="Manage your resources with tokens"
        subTitle={`In Devopness, a token is a secure way to access your resources without exposing your credentials.`}
      />
      <Illustration>
        <Img src={tokenImage} />
      </Illustration>
    </>
  )
}

export { TokenHeader }

import { FormText as Text } from '@devopness/ui-react'
import { Illustration } from '@components/Forms'
import { getImageAssetURLFor } from 'src/helpers/assets'

import { Img } from './styled'

const tokenImage = getImageAssetURLFor('add-project-image.png')

function TokenHeader() {
  return (
    <>
      <Text
        title="Manage your resources with API Token"
        subTitle={`In Devopness, an API Token is a secure way to access your resources without exposing your credentials.`}
      />
      <Illustration>
        <Img src={tokenImage} />
      </Illustration>
    </>
  )
}

export { TokenHeader }

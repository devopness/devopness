import { getColor } from '@devopness/ui-react'

import { Text } from 'src/components/Forms'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'

function TokenHeader() {
  return (
    <>
      <Text title="Revoke Token" />
      <div
        style={{
          paddingTop: '1rem',
        }}
      >
        <ReviewContentComponent
          content={`Proceeding with this action will permanently revoke this token. This action CANNOT BE UNDONE!`}
          prefix="DANGER:"
          icon="cloudWarning"
          iconColor={getColor('red.500')}
          backgroundColor={getColor('red.300')}
        />
      </div>
    </>
  )
}

export { TokenHeader }

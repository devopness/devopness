import { FlexContainer, Input, Label } from '@devopness/ui-react'
import { useFormContext } from 'react-hook-form'
import { Text } from 'src/components/Forms'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import { getColor } from 'src/helpers/theme'

const nameInputKey = 'confirmationName'

interface ConfirmationStepProps {
  teamName: string
  resourceType: string
  resourceName: string
  isUnlinkFromTeam: boolean
}

function ConfirmationStep({
  teamName,
  resourceType,
  resourceName,
  isUnlinkFromTeam,
}: ConfirmationStepProps) {
  const { register, errors } = useFormContext()

  const unlinkingResource = isUnlinkFromTeam ? resourceType : 'team'
  const unlinkingResourceName = isUnlinkFromTeam ? resourceName : teamName

  const subtitle = isUnlinkFromTeam
    ? `By unlinking the ${resourceType} "${resourceName}" from team "${teamName}", all team members will lose access to this ${resourceType} and its resources.`
    : `By unlinking team "${teamName}" from this ${resourceType}, all team members will lose access to "${resourceName}" and its resources.`

  return (
    <>
      <Text
        title={`Unlink ${unlinkingResource}: "${unlinkingResourceName}"`}
        subTitle={subtitle}
      />
      <div style={{ paddingTop: '1rem' }}>
        <ReviewContentComponent
          content="This action cannot be undone. The team will need to be linked again to restore access."
          prefix="WARNING:"
          icon="cloudWarning"
          iconColor={getColor('amber.500')}
          backgroundColor={getColor('amber.200')}
        />
      </div>
      <FlexContainer
        direction="column"
        align="stretch"
        gap="20px"
      >
        <div>
          <Label
            value={
              <>
                {`Confirm by typing the ${unlinkingResource} name below`}:{' '}
                <strong>{unlinkingResourceName}</strong>
              </>
            }
          />
          <Input
            name={nameInputKey}
            type="text"
            ref={register({
              required: true,
              validate: (value) =>
                value === unlinkingResourceName ||
                `The typed name must match the ${unlinkingResource} name`,
            })}
            error={errors[nameInputKey]}
            data-testid={nameInputKey}
          />
        </div>
      </FlexContainer>
    </>
  )
}

export { ConfirmationStep }

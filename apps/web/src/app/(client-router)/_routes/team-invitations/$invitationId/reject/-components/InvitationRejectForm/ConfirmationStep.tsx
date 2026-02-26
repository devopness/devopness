import { FlexContainer, Input, Label } from '@devopness/ui-react'
import { useFormContext } from 'react-hook-form'
import { Text } from 'src/components/Forms'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import { getColor } from 'src/helpers/theme'

const teamNameInputKey = 'teamName'
const teamNameErrorMsg = 'The typed name must match the team name'

interface ConfirmationStepProps {
  teamName: string
  projectName: string
}

function ConfirmationStep({ teamName, projectName }: ConfirmationStepProps) {
  const { register, errors } = useFormContext()

  return (
    <>
      <Text
        title={`Reject invitation to join: "${teamName}"`}
        subTitle={
          projectName
            ? `You are about to reject the invitation to join the ${teamName} team on the ${projectName} project.`
            : `You are about to reject the invitation to join the ${teamName} team.`
        }
      />
      <div style={{ paddingTop: '1rem' }}>
        <ReviewContentComponent
          content="Rejecting this invitation is permanent. You will need a new invitation to join this team in the future."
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
                Confirm rejection by typing the team name below:{' '}
                <strong>{teamName}</strong>
              </>
            }
          />
          <Input
            name={teamNameInputKey}
            type="text"
            ref={register({
              required: true,
              validate: (value) => value === teamName || teamNameErrorMsg,
            })}
            error={errors[teamNameInputKey]}
            data-testid={teamNameInputKey}
          />
        </div>
      </FlexContainer>
    </>
  )
}

export { ConfirmationStep }

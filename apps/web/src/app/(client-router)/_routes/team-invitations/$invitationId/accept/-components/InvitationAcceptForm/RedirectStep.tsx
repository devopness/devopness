import { FormText as Text } from '@devopness/ui-react'
import { getColor, getFont } from 'src/helpers/theme'

interface RedirectStepProps {
  projectName: string
  teamName: string
}

function RedirectStep({ projectName, teamName }: RedirectStepProps) {
  return (
    <>
      <Text
        title={`Join the ${teamName} team`}
        subTitle={`You've been invited to collaborate on the project ${projectName} as a member of the ${teamName} team.`}
      />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          fontFamily: getFont('roboto'),
          fontSize: '0.875rem',
          lineHeight: '1.5',
          color: getColor('blue.950'),
        }}
      >
        <p>
          By accepting this invitation, you’ll become a member of the{' '}
          <strong>{teamName}</strong> team
          {projectName && (
            <>
              , gaining access to the <strong>{projectName}</strong> project
            </>
          )}{' '}
          and collaborating with other team members.
        </p>

        <p>
          Once you confirm, the invitation will be accepted and your account
          will be linked to this team.
        </p>

        <p>Click the "CONFIRM" button below to join.</p>
      </div>
    </>
  )
}

export { RedirectStep }

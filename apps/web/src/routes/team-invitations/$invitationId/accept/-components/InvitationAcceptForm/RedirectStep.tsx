import { FormText } from '@devopness/ui-react'
import { getColor, getFont } from 'src/helpers/theme'

interface RedirectStepProps {
  projectName: string
  teamName: string
}

function RedirectStep({ projectName, teamName }: RedirectStepProps) {
  return (
    <>
      <FormText
        title={teamName ? `Join the ${teamName} team` : 'Join the team'}
        subTitle={
          teamName && projectName
            ? `You've been invited to collaborate on the project ${projectName} as a member of the ${teamName} team.`
            : "You've been invited to join a team on Devopness."
        }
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
          By accepting this invitation, you’ll become a member of{' '}
          {teamName ? (
            <>
              the <strong>{teamName}</strong> team
            </>
          ) : (
            'this team'
          )}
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

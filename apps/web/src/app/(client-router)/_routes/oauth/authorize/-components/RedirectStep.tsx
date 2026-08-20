import { getColor, getFont } from 'src/helpers/theme'
import { FormText as Text } from '@devopness/ui-react'

interface RedirectStepProps {
  clientName: string
}

function RedirectStep({ clientName }: RedirectStepProps) {
  return (
    <>
      <Text
        title={`Authorize ${clientName}`}
        subTitle={`This enables secure access to your account’s resources through the ${clientName}`}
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
          By confirming, you authorize "{clientName}" to access your Devopness
          account and manage your cloud infrastructure securely.
        </p>

        <p>
          This includes all operations supported by Devopness, such as
          provisioning resources, deploying apps, and performing CI/CD tasks on
          your behalf.
        </p>

        <p>Click the "CONFIRM" button below to proceed.</p>
      </div>
    </>
  )
}

export { RedirectStep }

import { Input } from '@devopness/ui-react'
import { useFormContext } from 'react-hook-form'
import { Label } from 'src/components/Forms'
import type { useTeam } from 'src/services/hooks/team'

import Header from './Header'

interface DetailsStepProps {
  team: ReturnType<typeof useTeam>['data']
}

function DetailsStep({ team }: DetailsStepProps) {
  const { register, errors } = useFormContext()

  return (
    <>
      <Header />

      <Label
        value="Name"
        helpValue={`The name of your team.`}
      />
      <Input
        key="team_name"
        name="name"
        type="text"
        placeholder="Developers"
        defaultValue={team?.name}
        error={errors?.name}
        ref={register({
          required: true,
        })}
      />
    </>
  )
}

export default DetailsStep

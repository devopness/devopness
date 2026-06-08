import { useEffect } from 'react'
import { Radio } from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form'
import { Text } from 'src/components/Forms'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import { getColor } from 'src/helpers/theme'

import { Container, CSPStrong } from './style'

type DiskVolumesStepProps = {
  cspName: string
  canKeepPersistentDisks: boolean
}
function DiskVolumesStep({
  cspName,
  canKeepPersistentDisks,
}: DiskVolumesStepProps) {
  const { control, errors, watch, setValue } = useFormContext()
  const isNoSelected = watch('deletePersistentDisks') === 'no'

  useEffect(() => {
    if (!canKeepPersistentDisks) {
      setValue('deletePersistentDisks', 'yes')
    }
  }, [
    canKeepPersistentDisks,
  ])

  return (
    <>
      <Text
        title="Delete Server: disk volumes"
        subTitle="At the time of server deletion, there is the option to retain the disk volumes in your <CSP> server's account, which may result in additional costs, or to delete them definitively all at once, losing all data in the server with no possibility of data recovery."
      />

      <Container>
        <Controller
          control={control}
          name="deletePersistentDisks"
          rules={{
            required: true,
          }}
          render={({ name, value, onChange }) => (
            <Radio.Root
              label="Delete persistent disks after deleting server?"
              name={name}
              value={value}
              onChange={onChange}
              error={
                errors?.deletePersistentDisks?.message as string | undefined
              }
            >
              <Radio.Item
                label={`No. Keep persistent disks. I am aware this will incur extra costs on my ${cspName} account.`}
                value="no"
                disabled={!canKeepPersistentDisks}
              />
              <Radio.Item
                label="Yes. Delete this server and its persistent disks, losing all data in the server."
                value="yes"
                disabled={!canKeepPersistentDisks}
              />
            </Radio.Root>
          )}
        />
      </Container>

      <ConditionalComponent condition={isNoSelected}>
        <ReviewContentComponent
          content={
            <>
              Maintaining persistent disks will incur extra costs on your{' '}
              <CSPStrong>{cspName}</CSPStrong> account. For details, see{' '}
              <CSPStrong>{cspName}</CSPStrong> documentation.
            </>
          }
          icon="cloudWarning"
          iconColor={getColor('amber.500')}
          backgroundColor={getColor('amber.150')}
          prefix="WARNING:"
        />
      </ConditionalComponent>
      <ConditionalComponent condition={!isNoSelected}>
        <ReviewContentComponent
          content="All persistent disks will be permanently destroyed."
          prefix="DANGER:"
          icon="cloudWarning"
          iconColor={getColor('red.500')}
          backgroundColor={getColor('red.300')}
        />
      </ConditionalComponent>
    </>
  )
}

export { DiskVolumesStep }

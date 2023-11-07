import React, { useEffect } from 'react'
import { useFormContext } from 'react-hook-form'

import { CSPStrong, Container } from './style'
import { Text } from 'src/components/Forms'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import { Radio } from 'src/components/Radio'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import { getColor } from 'src/helpers/theme'

type DiskVolumesStepProps = {
  cspName: string
  canKeepPersistentDisks: boolean
}
function DiskVolumesStep({
  cspName,
  canKeepPersistentDisks,
}: DiskVolumesStepProps) {
  const { control, watch, setValue } = useFormContext()
  const isNoSelected = watch('deletePersistentDisks') === 'no'

  useEffect(() => {
    if (!canKeepPersistentDisks) {
      setValue('deletePersistentDisks', 'yes')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
        <Radio.Root
          label="Delete persistent disks after deleting server?"
          rules={{ required: true }}
          name="deletePersistentDisks"
          control={control}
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
          icon="warningCloud"
          iconColor={getColor('tailwind.yellow.600')}
          backgroundColor={getColor('tailwind.yellow.200')}
          prefix="WARNING:"
        />
      </ConditionalComponent>
      <ConditionalComponent condition={!isNoSelected}>
        <ReviewContentComponent
          content="All persistent disks will be permanently destroyed."
          prefix="DANGER:"
          icon="warningCloud"
          iconColor={getColor('tailwind.red.500')}
          backgroundColor={getColor('tailwind.red.300')}
        />
      </ConditionalComponent>
    </>
  )
}

export { DiskVolumesStep }

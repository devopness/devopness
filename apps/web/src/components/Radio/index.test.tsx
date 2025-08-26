import React from 'react'
import { useForm } from 'react-hook-form'

import { fireEvent, render } from 'tests-utils/custom-render'

import { Radio } from '.'

function Template() {
  const { control } = useForm({
    defaultValues: {
      radio: 'yes',
    },
  })

  return (
    <Radio.Root
      control={control}
      name="radio"
      rules={{
        required: true,
      }}
      label="Some label"
    >
      <Radio.Item
        label="Yes"
        value="yes"
      />
      <Radio.Item
        label="No"
        value="no"
      />
    </Radio.Root>
  )
}

describe('<Radio />', () => {
  it('should render correctly', () => {
    const { getByText } = render(<Template />)

    expect(getByText('Some label')).toBeInTheDocument()
    expect(getByText('Yes')).toBeInTheDocument()
    expect(getByText('No')).toBeInTheDocument()
  })

  it('should render with initial radio checked', () => {
    const { getAllByRole } = render(<Template />)

    const radios = getAllByRole('radio')
    const firstRadio = radios[0]
    const restRadios = radios.slice(1)

    expect(firstRadio).toBeChecked()
    restRadios.forEach((radio) => {
      expect(radio).not.toBeChecked()
    })
  })

  it('should choose the correct radio', () => {
    const { getAllByRole } = render(<Template />)

    const radios = getAllByRole('radio')
    const firstRadio = radios[0]
    const restRadios = radios.slice(1)

    expect(firstRadio).toBeChecked()

    restRadios.forEach((radio) => {
      fireEvent.click(radio)
      expect(radio).toBeChecked()
      expect(firstRadio).not.toBeChecked()
    })
  })
})

import { Input } from '@devopness/ui-react'
import { useFormContext } from 'react-hook-form'
import { Label } from 'src/components/Forms'
import ProjectHeader from 'src/components/Projects/Header'

function FormStep() {
  const { register, formState } = useFormContext()

  return (
    <>
      <ProjectHeader />
      <Label
        value="Name"
        helpValue="A descriptive name that identifies this project. Examples: 'E-commerce Platform', 'Mobile Backend API', 'Marketing Website', 'Data Pipeline', 'Internal Tools'."
      />
      <Input
        key="project_name"
        name="name"
        type="text"
        placeholder="Company X Project"
        error={formState.errors?.name}
        ref={register({
          required: true,
        })}
      />
    </>
  )
}

export default FormStep

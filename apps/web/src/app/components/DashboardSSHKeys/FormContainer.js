import { withFormik } from 'formik'
import * as Yup from 'yup'
import { useWrappers } from 'app/helpers/redux'

import Form from './Form'

const REQUIRED = 'Field is required!'
const validationSchema = Yup.object()
  .shape({
    name: Yup.string().required(REQUIRED),
    SSHKey: Yup.string().required(REQUIRED),
  })

const mapPropsToValues = ({
  name = '',
  SSHKey = '',
}) => ({
  name,
  SSHKey,
})

export default useWrappers(
  withFormik({
    enableReinitialize: true,
    validationSchema,
    mapPropsToValues,
  }),
)(Form)

import { withFormik } from 'formik'
import * as Yup from 'yup'
import useAuth from 'app/redux/auth'
import { useWrappers } from 'app/helpers/redux'

import Form from './Form'

const REQUIRED = 'Field is required!'
const validationSchema = Yup.object()
  .shape({
    delete: Yup.string()
      .oneOf(['DELETE'], 'The field text is incorrect!')
      .required(REQUIRED),
  })

const onSubmit = (values, { props }) => {
  props.onDeleteKey()
}

export default useWrappers(
  withFormik({
    enableReinitialize: true,
    handleSubmit: onSubmit,
    validationSchema,
  }),
  useAuth,
)(Form)

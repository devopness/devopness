import { connect } from 'react-redux'

import {
  changeCurrentProject,
  setProjectsList,
  fetchProjectsList,
} from './constants'

// Make easy to import all important ducks information
import reducer, { initialState } from './reducer'
import epics from './epics'

import { duckStateToProps } from 'app/helpers/redux'

const mapDispatchToProps = (dispatch, props) => ({
  changeCurrentProject: data => dispatch(changeCurrentProject(data)),
  setProjectsList: data => dispatch(setProjectsList(data)),
  fetchProjectsList: data => dispatch(fetchProjectsList(data)),
})

export default connect(duckStateToProps('projects'), mapDispatchToProps)
export {
  epics,
  reducer,
  initialState,
}

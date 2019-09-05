import { connectDuck } from 'app/helpers/redux'

import {
  changeCurrentProject,
  fetchProjectsList,
  upsertProject,
} from './constants'

// Make easy to import all important ducks information
import reducer, { initialState } from './reducer'
import epics from './epics'

const mapDispatchToProps = (dispatch, props) => ({
  changeCurrentProject: data => dispatch(changeCurrentProject(data)),
  fetchProjectsList: data => dispatch(fetchProjectsList(data)),
  upsertProject: data => dispatch(upsertProject(data)),
})

export default connectDuck('projects', mapDispatchToProps)
export {
  epics,
  reducer,
  initialState,
}

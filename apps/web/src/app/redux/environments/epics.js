/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { combineEpics } from 'redux-observable'

import api from 'app/helpers/api'

export default combineEpics()

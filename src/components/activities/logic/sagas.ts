
import { all, put, takeLatest, call } from 'redux-saga/effects'
import * as actions from './actions'
import { apiLoadActivities } from './api'

export function * loadActivitiesWatcher (): Generator {
  yield takeLatest(actions.loadActivitiesRequest, loadActivitiesWorker)
}

export function * loadActivitiesWorker (): Generator {
  try {
    const response = ( (yield call(apiLoadActivities, {})) as Awaited<ReturnType<typeof apiLoadActivities>>)
    const data = response.data

    yield put(actions.loadActivitiesSuccess(data))
  } catch (error) {
    yield put(actions.loadActivitiesFailure(error as Error))
  }
}

export default function* activitiesSaga (): Generator {
  yield all([
    loadActivitiesWatcher()
  ])
}

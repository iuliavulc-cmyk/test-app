import { loadActivitiesWatcher } from '../components/activities/logic/sagas'
import { all } from 'redux-saga/effects'

export default function* rootSaga (): Generator {
  yield all([
    loadActivitiesWatcher()
  ])
}



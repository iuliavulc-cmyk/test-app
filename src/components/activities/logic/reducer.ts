import { combineReducers, createReducer } from '@reduxjs/toolkit'

import * as actions from './actions'
import { IApiActivitiesResponse } from './typings';

const handleLoadActivitiesSuccess = (state: IApiActivitiesResponse | null, action: ReturnType<typeof actions.loadActivitiesSuccess >): IApiActivitiesResponse => {
  const data = action.payload.data
  return { ...state,
    activities: [...data]}
}

const handleLoadActivitiesError = (_: Error | null, action: ReturnType<typeof actions.loadActivitiesFailure>): Error => {
  return action.payload.error
}

export const activitiesReducer = createReducer<IApiActivitiesResponse | null | Error >(
  null,
  builder => {
    builder
      .addCase(actions.loadActivitiesSuccess, handleLoadActivitiesSuccess)
      .addCase(actions.loadActivitiesFailure, handleLoadActivitiesError)
  }
)

export default combineReducers({
  activities: activitiesReducer,
})

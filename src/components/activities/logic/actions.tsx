import { createAction } from "@reduxjs/toolkit"
import * as types from "./types"
import { IApiActivity } from "./typings"

export const loadActivitiesRequest = createAction(
  types.LOAD_ACTIVITIES_REQUEST
)

export const loadActivitiesSuccess = createAction(
  types.LOAD_ACTIVITIES_SUCCESS,
  (activities: IApiActivity[]) => ({ payload: { data: activities } })
)

export const loadActivitiesFailure = createAction(
  types.LOAD_ACTIVITIES_FAILURE,
  (error: Error) => ({ payload: { error } })
)

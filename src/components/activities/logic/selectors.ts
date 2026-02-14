import { RootState } from '../../../store/store'
import { IApiActivitiesResponse } from './typings'  
export const activitiesSelector = (state: RootState): IApiActivitiesResponse | null |  Error => state.activities || null
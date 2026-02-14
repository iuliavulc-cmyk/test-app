import axios, { AxiosRequestConfig, AxiosResponse } from 'axios'
import { merge } from 'lodash'
import { IApiActivity } from './typings'



export const apiLoadActivities = (baseConfig: AxiosRequestConfig) : Promise<AxiosResponse<IApiActivity[]>> => {
  const url = 'https://fakerestapi.azurewebsites.net/api/v1/Activities'

  const config: AxiosRequestConfig = {
    url: url,
    method: 'GET'
  }

  const finalConfig = merge(baseConfig, config)
  return axios<IApiActivity[]>(finalConfig)
}
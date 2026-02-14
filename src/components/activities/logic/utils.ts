import { Unit } from 'convert-units'

import { IApiUserSettingsItem } from './api'
import { IUserSettingsItemEntity } from './typings'

export const apiUserSettingsItemsToUserSettingsItemEntities = (items: IApiUserSettingsItem[]): IUserSettingsItemEntity[] => {
  return items.map(item => ({
    key: item.key,
    value: item.value,
    abbreviation: getAbbreviationForUnit(item.value)
  }))
}

const getAbbreviationForUnit = (unit: string): Unit | undefined => {
  switch (unit) {
    case 'Meter': return 'm'
    case 'Feet': return 'ft'

    case 'Celsius': return 'C'
    case 'Fahrenheit': return 'F'

    default: return
  }
}
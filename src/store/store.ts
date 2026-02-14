import { combineReducers, configureStore, Reducer, Store as ReduxStore } from '@reduxjs/toolkit'
import createSagaMiddleware, { Saga, Task } from 'redux-saga'

import rootReducer from './rootReducer'
import rootSaga from './rootSaga'

// The singelton instance
let instance: Store

class Store {
  private asyncReducers: { [key: string]: Reducer } = {}

  private asyncSagas: { [key: string]: Task } = {}
  private runSaga?: ReturnType<typeof createSagaMiddleware>['run']

  public store?: ReduxStore

  constructor () {
    if ( instance ) {
      return instance
    }

    // Set up dictionaries for lazy loading sagas
    const sagaMiddleware = createSagaMiddleware()
    this.asyncSagas = {}
    this.runSaga = sagaMiddleware.run

    this.store = configureStore({
      reducer: this.createReducer(),
      devTools: true,
      middleware: (getDefaultMiddleware) => getDefaultMiddleware({ serializableCheck: false }).concat(sagaMiddleware)
    })

    // Start the root saga
    this.injectSaga('root', rootSaga)

    // eslint-disable-next-line @typescript-eslint/no-this-alias
    instance = this
  }

  public createReducer (asyncReducers: { [key: string]: Reducer } = {}) {
    return combineReducers({
      ...rootReducer,
      ...asyncReducers
    })
  }

  /**
   * Used to inject reducers when lazy loading.
   */
  injectReducer (key: string, asyncReducer: Reducer) {
    this.asyncReducers[key] = asyncReducer
    if (this.store) {
      this.store.replaceReducer(this.createReducer(this.asyncReducers))
    }
  }

  /**
     * Used to eject reducers.
     * Reducers aren't meant to be ejected and this will create warnings.
     */
  ejectReducer (key: string) {
    delete this.asyncReducers[key]
    if (this.store) {
      this.store.replaceReducer(this.createReducer(this.asyncReducers))
    }
  }

  /**
   * Used to inject/run sagas when lazy loading.
   * Note: Unlike reducers, where they are replaced, sagas are just executed in addition to already running.
   */
  injectSaga (key: string, asyncSaga: Saga) {
    if (this.asyncSagas[key]) {
      return
    }

    const task = this.runSaga && this.runSaga(asyncSaga)
    if (task === undefined) {
      return
    }

    this.asyncSagas[key] = task
  }
}

export default Store

export type RootState = ReturnType<ReturnType<Store['createReducer']>>

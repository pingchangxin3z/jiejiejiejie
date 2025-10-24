import React from 'react'
import { RootStore } from './RootStore'

export const StoreContext = React.createContext<RootStore | null>(null)

export const useStore = (): RootStore => {
  const store = React.useContext(StoreContext)
  if (!store) {
    throw new Error('useStore must be used within StoreContext.Provider')
  }
  return store
}
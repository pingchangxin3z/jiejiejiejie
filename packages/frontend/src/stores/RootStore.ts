import { makeAutoObservable } from 'mobx'

export class RootStore {
  constructor() {
    makeAutoObservable(this)
  }

  // 应用状态
  isLoading = false
  user = null

  setLoading(loading: boolean) {
    this.isLoading = loading
  }

  setUser(user: any) {
    this.user = user
  }
}
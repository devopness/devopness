export interface CreateActionProps<T = any> {
  type: string
  payload?: T
}

export function createAction<T = any>(type: string) {
  return (payload?: T): CreateActionProps<T> => ({ type, payload })
}

import { Action } from 'redux'

export interface CreateActionProps extends Action {
  type: string;
  payload?: any;
}

export const createAction = (type: string) => {
  return (payload?: any): CreateActionProps => ({ type, payload })
}

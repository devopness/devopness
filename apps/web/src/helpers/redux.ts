export interface CreateActionProps {
  type: string;
  payload?: any;
}

export const createAction = (type: string) => {
  return (payload?: any): CreateActionProps => ({ type, payload })
}

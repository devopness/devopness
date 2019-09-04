import { connect } from 'react-redux'

export const generateNewState = (state, key, payload) => ({
  ...state,
  [key]: payload,
})

export const createAction = type =>
  payload => ({ type, payload })

export const duckStateToProps = key =>
  state => state[key]

export const useWrappers = (...wrappers) =>
  Component =>
    wrappers.reduce(
      (Wrapper, curFunc) => curFunc(Wrapper),
      Component,
    )

const mergeProps = key => (stateProps, dispatchProps, ownProps) => {
  return ({
    ...ownProps,
    [key]: {
      ...stateProps,
      ...dispatchProps
    }
  })
}

export const connectDuck = (duck, mapDispatchToProps) =>
  connect(duckStateToProps(duck), mapDispatchToProps, mergeProps(duck))

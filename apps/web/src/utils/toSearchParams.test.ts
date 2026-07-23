import { toSearchParams } from './toSearchParams'

describe('toSearchParams', () => {
  it('includes only fields with a truthy value', () => {
    expect(
      toSearchParams({
        team: 'Platform Team',
        project: undefined,
      })
    ).toEqual({
      team: 'Platform Team',
    })
  })

  it('returns an empty object when no fields have a value', () => {
    expect(
      toSearchParams({
        team: undefined,
        project: undefined,
      })
    ).toEqual({})
  })
})

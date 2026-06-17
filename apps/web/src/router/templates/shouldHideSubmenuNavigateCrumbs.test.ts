import shouldHideSubmenuNavigateCrumbs from './shouldHideSubmenuNavigateCrumbs'

describe('shouldHideSubmenuNavigateCrumbs', () => {
  it('hides navigate crumbs on org home when sidebar covers context (desktop)', () => {
    expect(shouldHideSubmenuNavigateCrumbs('/@acme', true, 0, [])).toBe(true)
  })

  it('keeps navigate crumbs on org list pages (desktop)', () => {
    expect(
      shouldHideSubmenuNavigateCrumbs('/@acme/projects', true, 0, [
        { list: [] },
      ])
    ).toBe(false)
    expect(
      shouldHideSubmenuNavigateCrumbs('/@acme/credentials', true, 0, [
        { list: [] },
      ])
    ).toBe(false)
    expect(
      shouldHideSubmenuNavigateCrumbs('/@acme/teams', true, 0, [
        { list: [] },
      ])
    ).toBe(false)
    expect(
      shouldHideSubmenuNavigateCrumbs('/@acme/roles', true, 0, [
        { list: [] },
      ])
    ).toBe(false)
  })

  it('keeps navigate crumbs on the organizations list (desktop)', () => {
    expect(
      shouldHideSubmenuNavigateCrumbs('/organizations', true, 1, [
        { list: [] },
      ])
    ).toBe(false)
  })

  it('keeps navigate crumbs on mobile', () => {
    expect(
      shouldHideSubmenuNavigateCrumbs('/@acme/projects', false, 0, [])
    ).toBe(false)
  })

  it('hides generic project dashboard label when breadcrumb shows the project', () => {
    expect(
      shouldHideSubmenuNavigateCrumbs('/projects/123', true, 1, [
        { list: [] },
      ])
    ).toBe(true)
  })

  it('keeps navigate crumbs on drill-down pages', () => {
    expect(
      shouldHideSubmenuNavigateCrumbs('/@acme/projects/add', true, 2, [
        { list: [] },
        { list: [] },
      ])
    ).toBe(false)
  })
})

import { buildPageTitleFromUrl } from '.'

const routeVariations = [
  {
    route: '/404',
    expectedPageName: 'Not found',
  },
  {
    route: '/sign-in',
    expectedPageName: 'Sign In',
  },
  {
    route: '/sign-up',
    expectedPageName: 'Sign Up',
  },
  {
    route: '/action/456',
    expectedPageName: 'Action Details',
  },
  {
    route: '/resource-without-slash',
    expectedPageName: 'Resource Without Slash',
  },
  {
    route: '/resource-without-slashes',
    expectedPageName: 'Resource Without Slashe List',
  },
  {
    route: '/resourcewithslashes/',
    expectedPageName: 'Resourcewithslashe List',
  },
  {
    route: '/projects',
    expectedPageName: 'Project List',
  },
  {
    route: '/projects/add',
    expectedPageName: 'Project Add',
  },
  {
    route: '/projects/123/environments/add',
    expectedPageName: 'Project Environment Add',
  },
  {
    route: '/resourcewithslashes/add/',
    expectedPageName: 'Resourcewithslashe Add',
  },
  {
    route: '/projects/123',
    expectedPageName: 'Project Details',
  },
  {
    route: '/resource-with-slashes/1234/',
    expectedPageName: 'Resource With Slashe Details',
  },
  {
    route: '/projects/100/edit',
    expectedPageName: 'Project Edit',
  },
  {
    route: '/resource-with-slashes/987/edit/',
    expectedPageName: 'Resource With Slashe Edit',
  },
  {
    route: '/projects/1/teams/2/members',
    expectedPageName: 'Team Member List',
  },
  {
    route: '/projects/1/environments/2/daemons/3/edit',
    expectedPageName: 'Environment Daemon Edit',
  },
  {
    route: '/projects/101/teams/add',
    expectedPageName: 'Project Team Add',
  },
  {
    route: '/projects/1/environments/2/resources/3/subresources',
    expectedPageName: 'Resource Subresource List',
  },
  {
    route: '/projects/1/environments/2/resources/3/subresources/4',
    expectedPageName: 'Resource Subresource Details',
  },
  {
    route: '/projects/1/environments/2/resources/3/subresources/add',
    expectedPageName: 'Resource Subresource Add',
  },
  {
    route: '/projects/1/environments/2/resources/3/subresources/4/edit',
    expectedPageName: 'Resource Subresource Edit',
  },
  {
    route: '/projects/239/environments/419/ssh-keys/',
    expectedPageName: 'Environment Ssh Key List',
  },
  {
    route: '/projects/239/environments/419/ssh-keys/actions/',
    expectedPageName: 'Ssh Key Action List',
  },
  {
    route: '/projects/239/environments/419/ssh-keys/123/actions/targets',
    expectedPageName: 'Ssh Key Action Target List',
  },
]

describe('Page Title Helper', () => {
  it('Should return default title if no route provided', () => {
    const title = buildPageTitleFromUrl('')

    expect(title).toEqual('Devopness - Painless DevOps to everyone')
  })

  it('Should be compatible with all supported route variations', () => {
    routeVariations.forEach((data) => {
      const title = buildPageTitleFromUrl(data.route)
      expect(title).toEqual(`${data.expectedPageName} - Devopness`)
    })
  })
})

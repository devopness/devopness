import { joinPaths } from '.'

describe('joinPaths utils', () => {
  describe('Basic path joining', () => {
    it('Should join relative paths without leading slash', () => {
      const result = joinPaths([
        ':resourceType',
        ':resourceId',
        'edit',
      ])
      expect(result).toEqual(':resourceType/:resourceId/edit')
    })

    it('Should join absolute paths', () => {
      const result = joinPaths([
        '/projects',
        '123' as any,
        'environments',
        '456' as any,
      ])
      expect(result).toEqual('/projects/123/environments/456')
    })

    it('Should handle mixed relative and absolute segments', () => {
      const result = joinPaths([
        '/projects/:projectId/environments/:environmentId',
        'applications',
        ':applicationId',
      ])
      expect(result).toEqual(
        '/projects/:projectId/environments/:environmentId/applications/:applicationId'
      )
    })
  })

  describe('Hash fragments', () => {
    it('Should remove slashes between path and anchors', () => {
      const result = joinPaths([
        ':resourceType',
        ':resourceId',
        '#details',
      ])
      expect(result).toEqual(':resourceType/:resourceId#details')
    })

    it('Should handle hash fragments in absolute paths', () => {
      const result = joinPaths([
        '/projects/123/environments/456/applications/789' as any,
        '#daemons',
      ])
      expect(result).toEqual(
        '/projects/123/environments/456/applications/789#daemons'
      )
    })

    it('Should handle hash fragments with ../ navigation', () => {
      const result = joinPaths([
        '/projects/123/environments/456/applications/789' as any,
        '../../',
        '#virtual-hosts',
      ])
      expect(result).toEqual('/projects/123/environments/456#virtual-hosts')
    })
  })

  describe('Query parameters', () => {
    it('Should preserve query parameters', () => {
      const result = joinPaths([
        '/projects/123/environments/456' as any,
        'applications',
        'add',
        '?linked-resource-id=789' as any,
      ])
      expect(result).toEqual(
        '/projects/123/environments/456/applications/add?linked-resource-id=789'
      )
    })

    it('Should handle query parameters with ../ navigation', () => {
      const result = joinPaths([
        '/projects/123/environments/456/credentials/873' as any,
        '../../',
        'virtual-hosts',
        'add',
        '?application-id=873' as any,
      ])
      expect(result).toEqual(
        '/projects/123/environments/456/virtual-hosts/add?application-id=873'
      )
    })

    it('Should remove slashes between path and query params', () => {
      const result = joinPaths([
        '/projects/123/environments/456/applications' as any,
        '/?linked-resource-type=daemon' as any,
      ])
      expect(result).toEqual(
        '/projects/123/environments/456/applications?linked-resource-type=daemon'
      )
    })
  })

  describe('Resolving relative paths with ../', () => {
    it('Should resolve ../../ from application details to virtual-hosts/add', () => {
      const result = joinPaths([
        '/projects/2/environments/2/applications/43' as any,
        '../../',
        'virtual-hosts',
        'add',
        '?application-id=43' as any,
      ])
      expect(result).toEqual(
        '/projects/2/environments/2/virtual-hosts/add?application-id=43'
      )
    })

    it('Should resolve ../../ from credential details to virtual-hosts', () => {
      const result = joinPaths([
        '/projects/3/environments/3/credentials/873' as any,
        '../../',
        'virtual-hosts',
        'add',
        '?application-id=873' as any,
      ])
      expect(result).toEqual(
        '/projects/3/environments/3/virtual-hosts/add?application-id=873'
      )
    })

    it('Should handle ../../ when there are not enough parent directories', () => {
      // This case currently causes infinite loop - test documents the bug
      const result = joinPaths([
        '/organizations' as any,
        '../../',
        'virtual-hosts',
        'add',
        '?application-id=2045' as any,
      ])
      // Expected behavior: stop at root and continue with remaining path
      expect(result).toEqual('/virtual-hosts/add?application-id=2045')
    })

    it('Should resolve single ../ from resource list to parent', () => {
      const result = joinPaths([
        '/projects/2/environments/2/applications' as any,
        '../',
        'networks',
        '5' as any,
      ])
      expect(result).toEqual('/projects/2/environments/2/networks/5')
    })

    it('Should handle multiple consecutive ../ segments', () => {
      const result = joinPaths([
        '/projects/2/environments/2/applications/43/settings' as any,
        '../../../',
        'networks',
      ])
      expect(result).toEqual('/projects/2/environments/2/networks')
    })

    it('Should handle separate ../ segments (not combined)', () => {
      const result = joinPaths([
        '/projects/123/environments/123/applications/123' as any,
        '../',
        '../',
        '../',
        'add',
      ])
      expect(result).toEqual('/projects/123/environments/add')
    })

    it('Should handle mixed absolute segments with ../', () => {
      const result = joinPaths([
        '/projects/123/environments/456' as any,
        '../',
        'applications',
        '789',
      ])
      // ../applications from /environments/456/ goes to /environments/applications
      expect(result).toEqual('/projects/123/environments/applications/789')
    })

    it('Should handle going up two levels from nested path', () => {
      const result = joinPaths([
        '/projects/123/environments/456' as any,
        '../../',
        'applications',
        '789',
      ])
      // ../../applications from /environments/456/ goes to /projects/applications
      expect(result).toEqual('/projects/123/applications/789')
    })
  })

  describe('Real-world usage patterns from codebase', () => {
    describe('SubMenu "add" action', () => {
      it('Should append "add" to current path', () => {
        const result = joinPaths([
          '/projects/123/environments/456/applications' as any,
          'add',
        ])
        expect(result).toEqual(
          '/projects/123/environments/456/applications/add'
        )
      })
    })

    describe('Virtual hosts helper - AddResourceButton', () => {
      it('Should navigate from application details to virtual-hosts/add', () => {
        const result = joinPaths([
          '/projects/3/environments/3/applications/873' as any,
          '../../',
          'virtual-hosts',
          'add',
          '?application-id=873' as any,
        ])
        expect(result).toEqual(
          '/projects/3/environments/3/virtual-hosts/add?application-id=873'
        )
      })

      it('Should navigate from credential details to virtual-hosts/add', () => {
        const result = joinPaths([
          '/projects/3/environments/3/credentials/873' as any,
          '../../',
          'virtual-hosts',
          'add',
          '?application-id=873' as any,
        ])
        expect(result).toEqual(
          '/projects/3/environments/3/virtual-hosts/add?application-id=873'
        )
      })
    })

    describe('Daemons helper - AddResourceButton', () => {
      it('Should navigate from application details to daemons/add', () => {
        const result = joinPaths([
          '/projects/2/environments/2/applications/43' as any,
          '../../',
          'daemons',
          'add',
          '?application-id=43' as any,
        ])
        expect(result).toEqual(
          '/projects/2/environments/2/daemons/add?application-id=43'
        )
      })

      it('Should navigate to daemon details from application', () => {
        const result = joinPaths([
          '/projects/2/environments/2/applications/43' as any,
          '../../',
          'daemons',
          '99',
        ])
        expect(result).toEqual('/projects/2/environments/2/daemons/99')
      })
    })

    describe('SSL Certificate helper', () => {
      it('Should navigate from virtual-host to ssl-certificates', () => {
        const result = joinPaths([
          '/projects/2/environments/2/virtual-hosts/10' as any,
          '../../',
          'ssl-certificates',
          '5',
        ])
        expect(result).toEqual('/projects/2/environments/2/ssl-certificates/5')
      })

      it('Should navigate to ssl-certificates/add with query param', () => {
        const result = joinPaths([
          '/projects/2/environments/2/virtual-hosts/10' as any,
          '../../',
          'ssl-certificates',
          'add',
          '?virtual-host-id=10' as any,
        ])
        expect(result).toEqual(
          '/projects/2/environments/2/ssl-certificates/add?virtual-host-id=10'
        )
      })
    })

    describe('Application helper', () => {
      it('Should navigate from daemon to application', () => {
        const result = joinPaths([
          '/projects/2/environments/2/daemons/99' as any,
          '../../',
          'applications',
          '43',
        ])
        expect(result).toEqual('/projects/2/environments/2/applications/43')
      })
    })

    describe('Actions navigation', () => {
      it('Should create absolute action path from root', () => {
        const result = joinPaths([
          '/',
          'actions',
          '12345' as any,
        ])
        expect(result).toEqual('/actions/12345')
      })

      it('Should join base environment path with resource type', () => {
        const result = joinPaths([
          '/projects/2/environments/2' as any,
          'applications',
          '43',
        ])
        expect(result).toEqual('/projects/2/environments/2/applications/43')
      })

      it('Should join base environment path with resource type and add', () => {
        const result = joinPaths([
          '/projects/2/environments/2' as any,
          'applications',
          'add',
        ])
        expect(result).toEqual('/projects/2/environments/2/applications/add')
      })
    })

    describe('Archive/Unarchive navigation', () => {
      it('Should navigate to archive from environment', () => {
        const result = joinPaths([
          '/projects/2/environments/2' as any,
          'archive',
        ])
        expect(result).toEqual('/projects/2/environments/2/archive')
      })

      it('Should navigate to unarchive from environment', () => {
        const result = joinPaths([
          '/projects/2/environments/2' as any,
          'unarchive',
        ])
        expect(result).toEqual('/projects/2/environments/2/unarchive')
      })
    })

    describe('Network helper patterns', () => {
      it('Should navigate from subnet to network (resource details page)', () => {
        const result = joinPaths([
          '/projects/2/environments/2/subnets/10' as any,
          '../../',
          'networks',
          '5',
        ])
        expect(result).toEqual('/projects/2/environments/2/networks/5')
      })

      it('Should navigate from resource list to network', () => {
        const result = joinPaths([
          '/projects/2/environments/2/subnets' as any,
          '../',
          'networks',
          '5',
        ])
        expect(result).toEqual('/projects/2/environments/2/networks/5')
      })
    })

    describe('Edge cases from bug reports', () => {
      it('Should handle navigating from /organizations with ../../ (infinite loop bug)', () => {
        const result = joinPaths([
          '/organizations' as any,
          '../../',
          'virtual-hosts',
          'add',
          '?application-id=2045' as any,
        ])
        expect(result).toEqual('/virtual-hosts/add?application-id=2045')
      })

      it('Should handle too many ../ gracefully', () => {
        const result = joinPaths([
          '/projects/123' as any,
          '../',
          '../',
          '../',
          '../',
          '../',
          'applications',
        ])
        expect(result).toEqual('/applications')
      })

      it('Should handle single directory with multiple ../', () => {
        const result = joinPaths([
          '/projects' as any,
          '../',
          '../',
          'test',
        ])
        expect(result).toEqual('/test')
      })
    })

    describe('Current directory (.) handling', () => {
      it('Should ignore . (current directory) segments', () => {
        const result = joinPaths([
          '/projects/123' as any,
          '.' as any,
          'environments',
          '.' as any,
          '456' as any,
        ])
        expect(result).toEqual('/projects/123/environments/456')
      })

      it('Should handle ./ at the beginning', () => {
        const result = joinPaths([
          './projects' as any,
          'environments',
        ])
        expect(result).toEqual('projects/environments')
      })
    })

    describe('Multiple slashes normalization', () => {
      it('Should replace multiple consecutive slashes with single slash', () => {
        const result = joinPaths([
          '/projects///123//environments' as any,
          '456',
        ])
        expect(result).toEqual('/projects/123/environments/456')
      })
    })
  })
})

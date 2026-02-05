// Mock @reach/router for Storybook
import React from 'react'

export const navigate = (to: string, options?: any) => {
  console.log('[Storybook Mock] Navigate to:', to, options)
  return Promise.resolve()
}

export const Link = React.forwardRef<HTMLAnchorElement, any>(
  ({ to, children, ...props }, ref) => {
    return (
      <a
        ref={ref}
        href={to}
        onClick={(e: any) => {
          e.preventDefault()
          console.log('[Storybook Mock] Link clicked:', to)
        }}
        {...props}
      >
        {children}
      </a>
    )
  }
)

Link.displayName = 'Link'

export const Redirect = ({ to }: any) => {
  console.log('[Storybook Mock] Redirect to:', to)
  return null
}

export const Match = ({ children }: any) => {
  return children({ match: null, location: { pathname: '/storybook' } })
}

export const Router = ({ children }: any) => {
  return React.createElement('div', null, children)
}

export const useLocation = () => ({
  pathname: '/storybook-mock',
  search: '',
  hash: '',
  state: null,
  key: 'default',
})

export const useNavigate = () => navigate

export const useParams = () => ({})

export const useMatch = () => null

// Default export for compatibility
export default {
  navigate,
  Link,
  Redirect,
  Match,
  Router,
  useLocation,
  useNavigate,
  useParams,
  useMatch,
}

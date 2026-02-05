// Mock Next.js navigation hooks for Storybook
export const useRouter = () => ({
  push: (url: string) => console.log('[Storybook Mock] Navigate to:', url),
  replace: (url: string) => console.log('[Storybook Mock] Replace with:', url),
  back: () => console.log('[Storybook Mock] Go back'),
  forward: () => console.log('[Storybook Mock] Go forward'),
  refresh: () => console.log('[Storybook Mock] Refresh'),
  prefetch: () => Promise.resolve(),
})

export const usePathname = () => '/storybook-mock-path'

export const useSearchParams = () => new URLSearchParams()

export const useParams = () => ({})

export const redirect = (url: string) => {
  console.log('[Storybook Mock] Redirect to:', url)
}

export const permanentRedirect = (url: string) => {
  console.log('[Storybook Mock] Permanent redirect to:', url)
}

export const notFound = () => {
  console.log('[Storybook Mock] Not found called')
}

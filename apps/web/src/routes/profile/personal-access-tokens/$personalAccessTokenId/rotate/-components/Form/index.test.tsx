import type React from 'react'
import { screen } from '@testing-library/react'
import { useUserToken } from 'src/services/hooks/user'
import { render } from 'tests-utils/custom-render'

import { PersonalAccessTokenRotateForm } from '.'

jest.mock('@tanstack/react-router', () => ({
  useNavigate: () => jest.fn(),
  Link: ({ children, to }: { children: React.ReactNode; to: string }) => (
    <a href={to}>{children}</a>
  ),
}))

jest.mock('src/services/hooks/user', () => ({
  useUserToken: jest.fn(),
}))

const mockedUseUserToken = useUserToken as jest.MockedFunction<
  typeof useUserToken
>

const rotatedToken = {
  id: 'token-1',
  name: 'ci-deploy',
  token: 'new-secret-value',
  status: 'active',
  expires_at: '2026-12-21 12:00:00',
  created_at: '2026-01-01 12:00:00',
  updated_at: '2026-12-21 12:00:00',
}

describe('PersonalAccessTokenRotateForm', () => {
  it('rotates the token with the selected expiration and reveals the new secret', async () => {
    const rotate = jest.fn((_payload, onSuccess) =>
      onSuccess({ data: rotatedToken })
    )

    mockedUseUserToken.mockReturnValue({
      data: { id: 'token-1', name: 'ci-deploy', status: 'active' },
      rotate,
      isLoading: false,
      isMutating: false,
    } as unknown as ReturnType<typeof useUserToken>)

    const { user } = render(
      <PersonalAccessTokenRotateForm personalAccessTokenId="token-1" />
    )

    expect(screen.getByDisplayValue('ci-deploy')).toBeInTheDocument()

    await user.click(screen.getByRole('combobox'))
    await user.click(await screen.findByText(/7 days/))
    await user.click(screen.getByRole('button', { name: 'Confirm' }))

    expect(rotate).toHaveBeenCalledWith(
      {
        expiresAt: expect.stringMatching(
          /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/
        ),
      },
      expect.any(Function),
      expect.any(Function)
    )
    expect(await screen.findByText('new-secret-value')).toBeInTheDocument()
    expect(screen.getByText(/old secret stopped working/i)).toBeInTheDocument()
  })
})

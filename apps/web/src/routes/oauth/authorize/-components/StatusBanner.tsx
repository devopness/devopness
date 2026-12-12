import { Fragment, useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { Button, iconLoader } from '@devopness/ui-react'
import type { Icon } from '@devopness/ui-react'

import {
  Actions,
  Card,
  Description,
  Detail,
  Details,
  IconTile,
  Page,
  Title,
} from './styled'

type BannerAction = {
  label: string
  onClick: () => void
  loading?: boolean
}

type StatusBannerProps = {
  tone: 'info' | 'error' | 'success'
  icon: Icon
  title: string
  description?: string
  details?: ReadonlyArray<readonly [label: string, value: string]>
  detail?: string
  primaryAction: BannerAction
  secondaryAction?: BannerAction
  footer?: string
}

const ICON_SIZE = 28

/**
 * Renders a single full-page authorize state: title, optional description,
 * optional details box, actions, and optional metadata. The title receives
 * focus when it changes so assistive tech announces the new state; only the
 * error tone uses role="alert".
 */
function StatusBanner({
  tone,
  icon,
  title,
  description,
  details,
  detail,
  primaryAction,
  secondaryAction,
  footer,
}: StatusBannerProps): ReactNode {
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    titleRef.current?.focus()
  }, [title])

  const isBusy = primaryAction.loading === true

  return (
    <Page>
      <Card
        role={tone === 'error' ? 'alert' : undefined}
        aria-busy={isBusy || undefined}
      >
        <IconTile
          $tone={tone}
          aria-hidden="true"
        >
          {iconLoader(icon, ICON_SIZE)}
        </IconTile>
        <Title
          ref={titleRef}
          tabIndex={-1}
        >
          {title}
        </Title>
        {description && <Description>{description}</Description>}
        {details && (
          <Details>
            {details.map(([label, value]) => (
              <Fragment key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </Fragment>
            ))}
          </Details>
        )}
        {detail && <Detail>Details: {detail}</Detail>}
        <Actions>
          {secondaryAction && (
            <Button
              buttonType="outlinedSecondary"
              disabled={isBusy}
              onClick={secondaryAction.onClick}
              style={{ borderWidth: '1px' }}
              type="button"
            >
              {secondaryAction.label}
            </Button>
          )}
          <Button
            aria-disabled={isBusy || undefined}
            loading={primaryAction.loading}
            onClick={isBusy ? undefined : primaryAction.onClick}
            type="button"
          >
            {primaryAction.label}
          </Button>
        </Actions>
        {footer && <Detail>{footer}</Detail>}
      </Card>
    </Page>
  )
}

export { StatusBanner }

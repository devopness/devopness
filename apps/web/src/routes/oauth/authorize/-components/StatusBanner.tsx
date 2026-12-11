import { Fragment, useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { Button, iconLoader } from '@devopness/ui-react'
import type { Icon } from '@devopness/ui-react'

import {
  Actions,
  Card,
  Description,
  Detail,
  Facts,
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
  tone: 'info' | 'error'
  icon: Icon
  title: string
  description: string
  facts?: ReadonlyArray<readonly [label: string, value: string]>
  detail?: string
  primaryAction: BannerAction
  secondaryAction?: BannerAction
}

const ICON_SIZE = 28

/**
 * Renders a single full-page authorize state: title, description, actions, and
 * optional metadata. The title receives focus when it changes so assistive tech
 * announces the new state; only the error tone uses role="alert".
 */
function StatusBanner({
  tone,
  icon,
  title,
  description,
  facts,
  detail,
  primaryAction,
  secondaryAction,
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
        <Description>{description}</Description>
        {facts && (
          <Facts>
            {facts.map(([label, value]) => (
              <Fragment key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </Fragment>
            ))}
          </Facts>
        )}
        {detail && <Detail>Details: {detail}</Detail>}
        <Actions>
          <Button
            aria-disabled={isBusy || undefined}
            loading={primaryAction.loading}
            onClick={isBusy ? undefined : primaryAction.onClick}
            type="button"
          >
            {primaryAction.label}
          </Button>
          {secondaryAction && (
            <Button
              buttonType="outlinedSecondary"
              disabled={isBusy}
              onClick={secondaryAction.onClick}
              type="button"
            >
              {secondaryAction.label}
            </Button>
          )}
        </Actions>
      </Card>
    </Page>
  )
}

export { StatusBanner }

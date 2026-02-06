import React from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import { Tooltip } from '@devopness/ui-react'
import NavigationLink from 'src/components/NavigationLink'
import { isDefined } from 'src/utils/type-guards'

import { SourceAndHashSpan } from './styled'

type SourceAndHashProps = {
  commit: Pick<SdkModels.ActionDeploymentCommit, 'url' | 'message' | 'hash'>
  /** TODO: remove Partial type after database migrations are finished
   * Some applications may not have the new fields, and the web app
   * must handle those cases, while API/BE are being updated
   */
  deployment: Partial<Pick<SdkModels.ActionDeploymentContent, 'source_ref'>> & {
    source_type?: `${SdkModels.SourceType}`
  }
  tooltipOptions?: Omit<Parameters<typeof Tooltip>[0], 'children' | 'title'> & {
    title?: string
  }
  maxDisplayCharacters?: number
}

function SourceAndHash({
  deployment,
  commit,
  maxDisplayCharacters = 8,
  tooltipOptions,
}: SourceAndHashProps) {
  const hash = commit.hash.slice(0, maxDisplayCharacters)
  const source_ref =
    isDefined(deployment.source_ref) && deployment.source_ref.length >= 25
      ? `${deployment.source_ref.slice(0, 25)}...`
      : deployment.source_ref

  return (
    <Tooltip
      {...tooltipOptions}
      title={<>{tooltipOptions?.title || commit.message}</>}
    >
      <NavigationLink
        target="_blank"
        isExternalUrl
        to={commit.url}
      >
        <SourceAndHashSpan $withEllipsis>{hash}</SourceAndHashSpan>
        {isDefined(source_ref) && deployment.source_type !== 'commit' && (
          <SourceAndHashSpan>({source_ref})</SourceAndHashSpan>
        )}
      </NavigationLink>
    </Tooltip>
  )
}

export { SourceAndHash }

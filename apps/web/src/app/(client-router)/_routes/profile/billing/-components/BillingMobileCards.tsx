import React from 'react'
import type { PaginationProps } from '@devopness/ui-react'
import { Pagination } from '@devopness/ui-react'

import { TruncatedUsageLinkText } from './BillingUsageText'
import {
  BillingMobileCard,
  BillingMobileCardBody,
  BillingMobileEmptyWrapper,
  BillingMobileField,
  BillingMobileFieldLabel,
  BillingMobileFieldValue,
  BillingMobileList,
  BillingMobileLoadingCard,
  BillingMobileLoadingLine,
  BillingMobileLoadingList,
  BillingMobilePaginationWrapper,
  BillingMobileUsedCreditsValue,
} from './styled'

interface BillingMobileCardRow {
  projectHref: string
  projectName: string
  environmentName: string
  used_credits: number | string | null | undefined
  viewDetailsHref: string
}

interface BillingMobileCardsProps {
  tableData: BillingMobileCardRow[]
  isLoading: boolean
  pageCount: number
  pagination: PaginationProps
  emptyTableMessage?: string
}

function BillingMobileCards({
  tableData,
  isLoading,
  pageCount,
  pagination,
  emptyTableMessage,
}: BillingMobileCardsProps) {
  if (isLoading) {
    return (
      <BillingMobileLoadingList>
        {[
          0,
          1,
          2,
        ].map((index) => (
          <BillingMobileLoadingCard key={index}>
            <BillingMobileLoadingLine
              $width="42%"
              $height="9px"
            />
            <BillingMobileLoadingLine
              $width="100%"
              $height="16px"
              $marginTop="8px"
            />
            <BillingMobileLoadingLine
              $width="56%"
              $height="9px"
              $marginTop="10px"
            />
            <BillingMobileLoadingLine
              $width="68%"
              $height="16px"
              $marginTop="6px"
            />
          </BillingMobileLoadingCard>
        ))}
      </BillingMobileLoadingList>
    )
  }

  if (tableData.length === 0) {
    return (
      <BillingMobileEmptyWrapper>
        <div>{emptyTableMessage || ''}</div>
      </BillingMobileEmptyWrapper>
    )
  }

  return (
    <BillingMobileCardBody>
      <BillingMobileList>
        {tableData.map((row) => (
          <BillingMobileCard key={row.viewDetailsHref}>
            <BillingMobileField>
              <BillingMobileFieldLabel>Project</BillingMobileFieldLabel>
              <BillingMobileFieldValue>
                <TruncatedUsageLinkText
                  text={row.projectName}
                  to={row.projectHref}
                />
              </BillingMobileFieldValue>
            </BillingMobileField>
            <BillingMobileField>
              <BillingMobileFieldLabel>Environment</BillingMobileFieldLabel>
              <BillingMobileFieldValue>
                <TruncatedUsageLinkText
                  text={row.environmentName}
                  to={row.viewDetailsHref}
                />
              </BillingMobileFieldValue>
            </BillingMobileField>
            <BillingMobileField>
              <BillingMobileFieldLabel>Used credits</BillingMobileFieldLabel>
              <BillingMobileUsedCreditsValue>
                {Number(row.used_credits ?? 0).toLocaleString()}
              </BillingMobileUsedCreditsValue>
            </BillingMobileField>
          </BillingMobileCard>
        ))}
      </BillingMobileList>
      {pageCount > 1 && (
        <BillingMobilePaginationWrapper>
          <Pagination {...pagination} />
        </BillingMobilePaginationWrapper>
      )}
    </BillingMobileCardBody>
  )
}

export { BillingMobileCards }

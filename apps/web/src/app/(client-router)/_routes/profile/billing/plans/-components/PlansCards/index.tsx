import React, { useEffect, useState } from 'react'
import { getColor } from '@devopness/ui-react'
import type { Environments, Paddle } from '@paddle/paddle-js'
import { initializePaddle } from '@paddle/paddle-js'
import { useNavigate } from '@tanstack/react-router'
import { useUser } from 'src/services/hooks/user/user'

import type { BillingProductWithFeatures } from '../BillingPlansSummary'
import {
  CardContainer,
  CardsGrid,
  CtaWrapper,
  Cycle,
  Description,
  Dollar,
  DropdownArea,
  DropdownWrapper,
  FeatureItem,
  FeatureList,
  FeaturesContainer,
  HeaderBlock,
  Price,
  PriceAndDropdownBlock,
  PriceInline,
  PriceRow,
  ReadOnlyValue,
  RecommendedBadge,
  Select,
  SelectArrow,
  Spacer,
  StyledButton,
  Title,
} from './styled'

/**
 * Extracts the billing unit (e.g., "month", "year") from a billing period string
 * returned by the API.
 *
 * The API usually returns the billing period in the format: "`<number>` `<unit>`",
 * for example: "1 month", "1 year".
 * This function splits the string and returns only the unit part.
 *
 * @param {string} billingPeriod - The raw billing period string from the API (e.g. "1 month").
 * @returns {string} The billing unit (e.g., "month", "year").
 *
 * @example
 * getBillingUnit("1 month");   // "month"
 * getBillingUnit("1 year");    // "year"
 */
function getBillingUnit(billingPeriod: string): string {
  return billingPeriod.split(' ')[1] ?? billingPeriod
}

function ActionCreditsDropdown({
  planAllowedValues,
  onCreditChange,
  value,
  isReadOnly,
}: {
  planAllowedValues: {
    price: number
    credit_limit: number
    billing_period: string
  }[]
  onCreditChange: (value: number) => void
  value: number
  isReadOnly: boolean
}) {
  const options = planAllowedValues
    .map((option) => {
      const billingUnit = getBillingUnit(option.billing_period)
      return {
        value: option.credit_limit,
        label: `${option.credit_limit} credits / ${billingUnit}`,
      }
    })
    .sort((a, b) => a.value - b.value)

  return (
    <DropdownArea>
      {isReadOnly ? (
        <ReadOnlyValue>{options[0]?.label}</ReadOnlyValue>
      ) : (
        <DropdownWrapper>
          <Select
            value={value}
            onChange={(e) => onCreditChange(parseInt(e.target.value, 10))}
            disabled={isReadOnly}
          >
            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
              >
                {option.label}
              </option>
            ))}
          </Select>
          <SelectArrow
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
              clipRule="evenodd"
            />
          </SelectArrow>
        </DropdownWrapper>
      )}
    </DropdownArea>
  )
}

function Card({
  title,
  description,
  price,
  features,
  billing_period,
  isRecommended,
  dropdown,
  providerPlanId,
}: {
  title: string
  description: string
  price: number | string | undefined
  features: string[]
  billing_period: string
  isRecommended?: boolean
  dropdown?: React.ReactNode
  providerPlanId: string
}) {
  const [
    paddle,
    setPaddle,
  ] = useState<Paddle>()
  const { user } = useUser()
  const navigate = useNavigate()

  useEffect(() => {
    initializePaddle({
      environment: import.meta.env.VITE_PADDLE_ENVIRONMENT as Environments,
      token: import.meta.env.VITE_PADDLE_CLIENT_SIDE_TOKEN,
      checkout: {
        settings: {
          allowLogout: false,
          allowDiscountRemoval: true,
          showAddDiscounts: true,
          showAddTaxId: true,
          displayMode: 'overlay',
          theme: 'light',
          variant: 'one-page',
        },
      },

      eventCallback: (data) => {
        if (data.name === 'checkout.completed') {
          navigate({ to: '/profile/billing' })
        }
      },
    }).then((instance) => setPaddle(instance))
  }, [])

  const handleCheckout = () => {
    if (!user?.email) return

    paddle?.Checkout.open({
      items: [
        {
          priceId: providerPlanId,
          quantity: 1,
        },
      ],
      customer: {
        email: user.email,
      },
      customData: {
        subscriptor: {
          id: user?.id,
          type: 'User',
        },
      },
    })
  }

  return (
    <CardContainer $isRecommended={isRecommended}>
      {isRecommended && <RecommendedBadge>Most Popular</RecommendedBadge>}

      <HeaderBlock>
        <Title>{title}</Title>
        <Description>{description}</Description>
      </HeaderBlock>

      <Spacer height={12} />

      <PriceAndDropdownBlock>
        <PriceRow>
          <PriceInline>
            <Dollar>$</Dollar>
            <Price>{price}</Price>
            <Cycle>/{getBillingUnit(billing_period)}</Cycle>
          </PriceInline>
        </PriceRow>

        <Spacer height={8} />

        {dropdown ?? null}

        <Spacer height={4} />
      </PriceAndDropdownBlock>

      <CtaWrapper>
        <StyledButton
          backgroundColor={
            isRecommended ? getColor('purple.800') : getColor('white')
          }
          borderColor={getColor('purple.800')}
          $isRecommended={isRecommended}
          onClick={handleCheckout}
        >
          <span>Choose Plan</span>
        </StyledButton>
      </CtaWrapper>

      <Spacer height={12} />

      <FeaturesContainer>
        <FeatureList>
          {features.map((feature, idx) => (
            <FeatureItem key={idx}>{feature}</FeatureItem>
          ))}
        </FeatureList>
      </FeaturesContainer>
    </CardContainer>
  )
}

function PlansCards({
  subscriptionProducts,
}: {
  subscriptionProducts: BillingProductWithFeatures[]
}) {
  const [
    selectedCredits,
    setSelectedCredits,
  ] = useState<Record<string, number>>(() => {
    const initialState: Record<string, number> = {}
    subscriptionProducts.forEach((plan) => {
      if (plan.plans.length > 0) {
        initialState[plan.name] = plan.plans[0].credit_limit
      }
    })
    return initialState
  })

  return (
    <CardsGrid>
      {subscriptionProducts.map((product, idx) => {
        const selected = selectedCredits[product.name]
        const selectedCreditsValue = selected ?? product.plans[0].credit_limit

        const matchingPlan = product.plans.find(
          (v) => v.credit_limit === selectedCreditsValue
        )

        const isReadOnly = product.plans.length <= 1

        return (
          <Card
            key={`${product.name}-${idx}`}
            title={product.name}
            description={product.hint as string}
            price={matchingPlan?.price}
            billing_period={matchingPlan?.billing_period as string}
            features={product.features}
            isRecommended={product.name === 'Devopness Pro'}
            dropdown={
              <ActionCreditsDropdown
                planAllowedValues={product.plans}
                value={selectedCreditsValue}
                isReadOnly={isReadOnly}
                onCreditChange={(val) =>
                  setSelectedCredits((prev) => ({
                    ...prev,
                    [product.name]: val,
                  }))
                }
              />
            }
            providerPlanId={matchingPlan?.provider_plan_id as string}
          />
        )
      })}
    </CardsGrid>
  )
}

export { PlansCards }

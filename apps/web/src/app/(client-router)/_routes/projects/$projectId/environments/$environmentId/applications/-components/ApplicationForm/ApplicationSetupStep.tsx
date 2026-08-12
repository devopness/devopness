import { getFont } from '@devopness/ui-react'
import { Text } from 'src/components/Forms'
import styled from 'styled-components'

interface ChoiceCardButtonProps {
  $selected?: boolean
}

const ChoiceGrid = styled.div`
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  margin-top: 24px;
`

const ChoiceCardButton = styled.button<ChoiceCardButtonProps>`
  appearance: none;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
  padding: 18px 20px;
  border-radius: 18px;
  border: 1px solid ${({ $selected }) => ($selected ? '#7c3aed' : '#cbd5e1')};
  background: ${({ $selected }) => ($selected ? '#f5f3ff' : '#fff')};
  box-shadow: ${({ $selected }) =>
    $selected
      ? '0 10px 24px rgba(124, 58, 237, 0.08)'
      : '0 1px 2px rgba(15, 23, 42, 0.04)'};
  color: #0f172a;
  text-align: left;
  cursor: pointer;
  font-family: ${getFont('roboto')};
  transition:
    transform 120ms ease,
    border-color 120ms ease,
    box-shadow 120ms ease,
    background 120ms ease;

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    border-color: #7c3aed;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.55;
  }
`

const ChoiceCardBadge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 999px;
  background: #f1f5f9;
  color: #475569;
  font-size: 11px;
  line-height: 1.4;
  font-weight: 700;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  font-family: ${getFont('roboto')};
`

const ChoiceCardTitle = styled.span`
  font-size: 16px;
  line-height: 1.2;
  font-weight: 700;
  color: #0f172a;
  font-family: ${getFont('montserrat')};
`

const ChoiceCardDescription = styled.span`
  font-size: 13px;
  line-height: 1.5;
  color: #475569;
  font-family: ${getFont('roboto')};
`

function ApplicationSetupStep() {
  return (
    <>
      <Text
        title="How do you want to start?"
        subTitle="Start from your own Git repository or pick a curated template."
      />

      <ChoiceGrid>
        <ChoiceCardButton
          type="button"
          $selected
        >
          <ChoiceCardBadge>Available now</ChoiceCardBadge>
          <ChoiceCardTitle>Deploy my own app</ChoiceCardTitle>
          <ChoiceCardDescription>
            Deploy your own applications from a Git repository
          </ChoiceCardDescription>
        </ChoiceCardButton>

        <ChoiceCardButton
          type="button"
          disabled
        >
          <ChoiceCardBadge>Coming soon</ChoiceCardBadge>
          <ChoiceCardTitle>Self-host an open source app</ChoiceCardTitle>
          <ChoiceCardDescription>
            Deploy popular open source apps, with opinionated defaults.
          </ChoiceCardDescription>
        </ChoiceCardButton>
      </ChoiceGrid>
    </>
  )
}

export { ApplicationSetupStep }

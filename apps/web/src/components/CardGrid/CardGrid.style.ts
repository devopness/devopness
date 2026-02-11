import styled from 'styled-components'

const CARD_HEIGHT = 160

export const GridWrapper = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 70vh;
  box-sizing: border-box;
  padding: 1.25rem;
  padding-left: max(1.25rem, env(safe-area-inset-left));
  padding-right: max(1.25rem, env(safe-area-inset-right));

  @media (min-width: 641px) {
    padding-top: 2rem;
    padding-bottom: 2rem;
    padding-left: max(2.25rem, env(safe-area-inset-left));
    padding-right: max(2.25rem, env(safe-area-inset-right));
  }
`

export const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: ${CARD_HEIGHT}px;
  gap: 1.5rem;
  align-items: start;
  flex-grow: 1;
  min-width: 0;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  @media (min-width: 641px) and (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;
  }
`

export const PaginationWrapper = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  padding: 1.5rem 0;
`

export const PaginationButton = styled.button<{ $active?: boolean }>`
  padding: 0.4rem 0.75rem;
  border-radius: 6px;
  border: 1px solid rgb(229, 231, 235); /* gray-200 */
  background-color: ${({ $active }) =>
    $active
      ? 'rgb(99, 102, 241)'
      : 'rgb(255, 255, 255)'}; /* indigo-500 / white */
  color: ${({ $active }) =>
    $active ? 'rgb(255, 255, 255)' : 'rgb(31, 41, 55)'}; /* white / gray-800 */
  cursor: pointer;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:hover:not(:disabled) {
    background-color: ${({ $active }) =>
      $active
        ? 'rgb(79, 70, 229)'
        : 'rgb(243, 244, 246)'}; /* indigo-600 / gray-100 */
  }
`

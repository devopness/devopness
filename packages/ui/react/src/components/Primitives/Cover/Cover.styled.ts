import { styled } from 'styled-components'

import { Color, getColor } from 'src/colors'
type StyledCoverProps = {
  $backgroundColor: Color
}

export const Container = styled.div<StyledCoverProps>`
  display: grid;
  grid-template-columns: auto;
  grid-template-rows: 82px 1fr;
  align-items: center;
  /* Fill the parent column so a child image narrower than the column does not shrink the cover and leave a gap beside its background. */
  width: 100%;
  height: 100vh;
  max-width: 100%;
  background-color: ${(props) => getColor(props.$backgroundColor)};
  text-align: center;

  & img {
    margin: 0 auto;
    align-self: flex-end;

    &:nth-child(2) {
      width: 100%;
    }
  }

  & video {
    max-width: 100%;
    max-height: 100%;
  }
`

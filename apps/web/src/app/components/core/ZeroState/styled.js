
import styled from 'styled-components'

import CoreText from 'app/components/core/Text'

export const NoStateText = styled(CoreText)`
    &&& {
        padding: 20px 40px;
    }
`
// TODO ref me plsss | Turn into styled components|
export const NoStateContainer = styled.div`
    margin: 20px auto;

    width: 50%;
    padding-bottom: 50%;

    div {
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;

        /* Horizontal Center */
        text-align: center;
        /* Vertical Center */
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
    }

    .srcImg {
        position: relative;
        z-index:1;
    }
    .bgImg {
        padding: 2em;
        height: 100%;
    }
`
export const ContentContainer = styled.div`
    position: relative;
`

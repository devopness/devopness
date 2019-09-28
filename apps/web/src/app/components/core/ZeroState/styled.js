
import styled from 'styled-components'

import { getPropsBackground } from 'app/helpers/theme'
import CoreText from 'app/components/core/Text'

export const NoStateText = styled(CoreText)`
    &&& {
        padding: 20px 40px;
    }
`

export const NoStateContainer = styled.div`
    margin: 20px auto;
    border-radius: 50%;
    background-color: ${getPropsBackground()};
    border: 2px solid ${getPropsBackground('stroke')};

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
`

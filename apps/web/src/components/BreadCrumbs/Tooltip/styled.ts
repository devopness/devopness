import MuiTooltip from '@material-ui/core/Tooltip'
import { getColor, getFont } from '@devopness/ui-react'
import { withStyles } from '@material-ui/core'

/**
 * Material UI v4 - Tooltip
 *
 * Using Tooltip v4 on <BreadCrumbs />
 * because of a bug in v6's Tooltip
 * that causes excessive re-rendering,
 * see mui/material-ui#41144 and DVN-16552
 *
 * @see {@link https://github.com/mui/material-ui/issues/41144 | mui/material-ui#41144}
 * @see {@link https://devopness.atlassian.net/browse/DVN-16552 | DVN-16552}
 */
export const TooltipMuiV4 = withStyles({
  tooltip: {
    backgroundColor: getColor('blue.950'),
    fontSize: '11px',
    fontFamily: getFont('roboto'),
  },
})(MuiTooltip)

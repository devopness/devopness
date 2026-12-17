import { useLog } from 'src/services/hooks/log'
import LoggerUtils from 'src/utils/LoggerUtils'

interface ActionLogViewerProps {
  actionId: number | undefined
  targetId: number | undefined
  order: number | undefined
}

/**
 * Owning the useLog subscription here lets several panels fetch at the same
 * time; a shared selection would make the last LOG click cancel earlier ones.
 */
function ActionLogViewer({ actionId, targetId, order }: ActionLogViewerProps) {
  const { data } = useLog(actionId, targetId, order)

  return <LoggerUtils text={data?.step?.output ?? undefined} />
}

export { ActionLogViewer }

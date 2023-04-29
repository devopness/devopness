import moment from "moment";

interface TimeFormatOptionsProps {
  format: string;
}

export function timeFormat(data: string, options: TimeFormatOptionsProps) {
  if (!data) {
    return '-';
  }
  const { format } = options;
  return moment.utc(data).local().format(format)
}

export function dateTimeFormat(date?: string | null) {
  return timeFormat(date ?? '', { format: 'MMMM DD, YYYY, HH:mm:ss' })
}

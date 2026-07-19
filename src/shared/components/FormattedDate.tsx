import { useFormatter } from "next-intl";

export function FormattedDate({
  date,
  formatOptions,
}: {
  date: string | Date | number;
  formatOptions?: any;
}) {
  const format = useFormatter();
  if (!date) return null;
  return <>{format.dateTime(new Date(date), formatOptions)}</>;
}

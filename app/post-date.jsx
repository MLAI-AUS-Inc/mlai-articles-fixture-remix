const format = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" });

export default function PostDate({ day }) {
  return <time dateTime={day}>{format.format(new Date(day))}</time>;
}

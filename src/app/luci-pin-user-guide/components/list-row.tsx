export type ListRowData = {
  text: string;
};
/** A list row. */
export default function ListRow({ d }: { d: ListRowData }) {
  return (
    <li className="list-item my-1 pl-2">
      {d.text}
    </li>
  );
}

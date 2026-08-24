export type ListRow2Data = {
  text: string;
  text2: string;
  text3: string;
};
/** A list row. */
export default function ListRow2({ d }: { d: ListRow2Data }) {
  return (
    <li className="list-item my-1 pl-2">
      {d.text}
      <strong className="inline text-background font-bold">
        {d.text2}
      </strong>
      {d.text3}
    </li>
  );
}

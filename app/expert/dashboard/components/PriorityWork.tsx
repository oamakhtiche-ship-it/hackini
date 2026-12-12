import Link from "next/link";

type State = "Needs review" | "Published" | "Draft";

export type PriorityItem = {
  id: string;
  item: string;
  region: string;
  state: State;
  action: "Review" | "View" | "Edit";
  href: string;
};

const stateClass: Record<State, string> = {
  "Needs review": "is-review",
  Published: "is-published",
  Draft: "is-draft",
};

export default function PriorityWork({ rows }: { rows: PriorityItem[] }) {
  return (
    <section className="ed-priority">
      <h2>Priority work</h2>
      <p className="ed-priority-sub">
        A view of recent and pending items across the workspace.
      </p>

      <div className="ed-table-wrap">
        <table className="ed-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Region</th>
              <th>State</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="ed-cell-item">{r.item}</td>
                <td>{r.region}</td>
                <td>
                  <span className={`ed-badge ${stateClass[r.state]}`}>{r.state}</span>
                </td>
                <td>
                  <Link href={r.href} className="ed-action">
                    {r.action}
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
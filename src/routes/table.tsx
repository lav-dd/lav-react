import { useState } from "react";
import { Table, TableSortHeader } from "#lib";
const orders = [
  { id: 1042, date: "12月20日", price: 4800 },
  { id: 1038, date: "12月12日", price: 2300 },
  { id: 1031, date: "12月3日", price: 12600 },
];

export default function Page() {
  const [sort, setSort] = useState<"ascending" | "descending">();
  const sorted = sort
    ? orders.toSorted((a, b) => (a.price - b.price) * (sort === "ascending" ? 1 : -1))
    : orders;
  return (
    <>
      <div style={{ maxWidth: "100%", width: "32rem" }}>
        <Table
          caption="12月の注文"
          width="full"
          cellBorder="bottom"
          rowHoverHighlight
          style={{ whiteSpace: "nowrap" }}
        >
          <thead>
            <tr>
              <th className="dads-table__col-header" scope="col">
                注文番号
              </th>
              <th className="dads-table__col-header" scope="col">
                注文日
              </th>
              <TableSortHeader
                sort={sort}
                onClick={() => setSort(sort === "ascending" ? "descending" : "ascending")}
              >
                金額
              </TableSortHeader>
            </tr>
          </thead>
          <tbody>
            {sorted.map((order) => (
              <tr key={order.id}>
                <th className="dads-table__row-header" scope="row">
                  {order.id}
                </th>
                <td>{order.date}</td>
                <td>{order.price.toLocaleString("ja-JP")}円</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
      <div style={{ width: "12rem" }}>
        <Table size="dense" rowStripe cellBorder style={{ whiteSpace: "nowrap" }}>
          <tbody>
            <tr>
              <td>幅が足りない表は横にスクロールします</td>
              <td>東京都</td>
            </tr>
            <tr>
              <td>影で続きがあることを示します</td>
              <td>大阪府</td>
            </tr>
          </tbody>
        </Table>
      </div>
    </>
  );
}

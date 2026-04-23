"use client";
import Table from "@/components/common/Table"; // default import
import AdminButton from "../AdminButton";       // default import

export default function AdminTable({
  columns = [],
  data = [],
  onEdit,
  onDelete,
}) {

  return (

    <table border="1" width="100%">

      <thead>
        <tr>

          {columns.map((col) => (
            <th key={col.key}>{col.label}</th>
          ))}

          <th>Actions</th>

        </tr>
      </thead>

      <tbody>

        {data.map((item) => (

          <tr key={item.product_id}>

            {columns.map((col) => (
              <td key={col.key}>{item[col.key]}</td>
            ))}

            <td>

              <button onClick={() => onEdit && onEdit(item)}>
                Edit
              </button>

              <button onClick={() => onDelete && onDelete(item)}>
                Delete
              </button>

            </td>

          </tr>

        ))}

      </tbody>

    </table>

  );
}


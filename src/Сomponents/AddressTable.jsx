import { useState } from 'react';
import TableRow from './TableRow';

export default function AddressTable({ data, updateEntry }) {
  if (data.length === 0) return <p>No data to display</p>;

  return (
    <table border="1" cellPadding="5">
      <thead>
        <tr>
          <th>ID</th>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Phone</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {data.map((entry) => (
          <TableRow key={entry.id} entry={entry} updateEntry={updateEntry} />
        ))}
      </tbody>
    </table>
  );
}

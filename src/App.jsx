import { useState } from 'react';
import AddressForm from './Сomponents/AddressForm';
import AddressTable from './Сomponents/AddressTable'

let nextId = 1;

export default function App() {
  const [books, setBooks] = useState([]);

  const addEntry = (data) => {
    setBooks([...books, { ...data, id: nextId++ }]);
  };

  const updateEntry = (updated) => {
    setBooks(books.map((b) => (b.id === updated.id ? updated : b)));
  };

  return (
    <div>
      <h1>Address Book</h1>
      <AddressForm addEntry={addEntry} />
      <AddressTable data={books} updateEntry={updateEntry} />
    </div>
  );
}

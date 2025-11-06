import { useState } from 'react';

export default function TableRow({ entry, updateEntry }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ ...entry });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.firstName) newErrors.firstName = 'The first name is required';
    if (!formData.lastName) newErrors.lastName = 'The last name is required';
    if (!formData.phone) newErrors.phone = 'The phone is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    updateEntry(formData);
    setIsEditing(false);
  };

  return (
    <tr>
      <td>{entry.id}</td>
      <td>
        {isEditing ? (
          <>
            <input name="firstName" value={formData.firstName} onChange={handleChange} />
            {errors.firstName && <span style={{ color: 'red' }}>{errors.firstName}</span>}
          </>
        ) : (
          entry.firstName
        )}
      </td>
      <td>
        {isEditing ? (
          <>
            <input name="lastName" value={formData.lastName} onChange={handleChange} />
            {errors.lastName && <span style={{ color: 'red' }}>{errors.lastName}</span>}
          </>
        ) : (
          entry.lastName
        )}
      </td>
      <td>
        {isEditing ? (
          <>
            <input name="phone" value={formData.phone} onChange={handleChange} />
            {errors.phone && <span style={{ color: 'red' }}>{errors.phone}</span>}
          </>
        ) : (
          entry.phone
        )}
      </td>
      <td>
        {isEditing ? (
          <button onClick={handleSave}>Save</button>
        ) : (
          <button onClick={() => setIsEditing(true)}>Edit</button>
        )}
      </td>
    </tr>
  );
}

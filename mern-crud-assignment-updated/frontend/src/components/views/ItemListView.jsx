import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getItems, deleteItem } from '../../services/api';

export default function ItemListView() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      setLoading(true);
      const data = await getItems();
      setItems(data);
    } catch (e) {
      setError(e.message || 'Failed to load items');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const onDelete = async (id) => {
    if (!confirm('Delete this item?')) return;
    await deleteItem(id);
    load();
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Items</h2>
      <table className="w-full bg-white rounded shadow overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            <th className="text-left p-2">Title</th>
            <th className="text-left p-2">Price</th>
            <th className="text-left p-2">Created</th>
            <th className="text-left p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item._id} className="border-t">
              <td className="p-2">
                <Link className="underline" to={`/items/${item._id}`}>{item.title}</Link>
              </td>
              <td className="p-2">${item.price?.toFixed(2)}</td>
              <td className="p-2">{new Date(item.createdAt).toLocaleString()}</td>
              <td className="p-2 space-x-2">
                <Link className="px-2 py-1 border rounded" to={`/edit-item/${item._id}`}>Edit</Link>
                <button className="px-2 py-1 bg-red-600 text-white rounded" onClick={() => onDelete(item._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

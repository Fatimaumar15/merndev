import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getItemById } from '../../services/api';

export default function ItemDetailsView() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getItemById(id).then(setItem).catch(e => setError(e.message));
  }, [id]);

  if (error) return <p className="text-red-600">{error}</p>;
  if (!item) return <p>Loading...</p>;

  return (
    <article className="max-w-2xl bg-white p-4 rounded shadow">
      <h2 className="text-3xl font-semibold mb-2">{item.title}</h2>
      <p className="text-gray-600 mb-4">${item.price?.toFixed(2)}</p>
      <p className="mb-4 whitespace-pre-wrap">{item.description || 'No description'}</p>
      <p className="text-xs text-gray-500 mb-4">Created: {new Date(item.createdAt).toLocaleString()}</p>
      <div className="space-x-2">
        <Link to={`/edit-item/${item._id}`} className="px-3 py-2 border rounded">Edit</Link>
        <Link to="/items" className="px-3 py-2 bg-black text-white rounded">Back to list</Link>
      </div>
    </article>
  );
}

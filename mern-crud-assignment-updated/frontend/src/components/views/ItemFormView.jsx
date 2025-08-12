import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createItem, getItemById, updateItem } from '../../services/api';

export default function ItemFormView({ mode='create' }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const [form, setForm] = useState({ title: '', description: '', price: 0 });
  const [error, setError] = useState('');

  useEffect(() => {
    if (mode === 'edit' && id) {
      getItemById(id).then(setForm).catch(e => setError(e.message));
    }
  }, [mode, id]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: name === 'price' ? Number(value) : value }));
  };

  const validate = () => form.title.trim().length >= 3;

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return setError('Title must be at least 3 characters');
    try {
      if (mode === 'create') await createItem(form);
      else await updateItem(id, form);
      navigate('/items');
    } catch (e) {
      setError(e.message || 'Save failed');
    }
  };

  return (
    <form onSubmit={onSubmit} className="max-w-xl bg-white p-4 rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">{mode === 'create' ? 'Add Item' : 'Edit Item'}</h2>
      {error && <p className="text-red-600 mb-2">{error}</p>}
      <label className="block mb-2">Title
        <input className="w-full border rounded p-2" name="title" value={form.title} onChange={onChange} required minLength={3} />
      </label>
      <label className="block mb-2">Description
        <textarea className="w-full border rounded p-2" name="description" value={form.description} onChange={onChange} />
      </label>
      <label className="block mb-4">Price
        <input type="number" className="w-full border rounded p-2" name="price" value={form.price} onChange={onChange} step="0.01" />
      </label>
      <div className="space-x-2">
        <button className="px-4 py-2 bg-black text-white rounded" type="submit">Save</button>
        <button className="px-4 py-2 border rounded" type="button" onClick={() => navigate(-1)}>Cancel</button>
      </div>
    </form>
  );
}

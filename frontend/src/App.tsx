import { useEffect, useState } from 'react';
import { api } from './api';
import { Item } from './types';

function App() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const loadItems = async () => {
    setLoading(true);
    setError(null);
    try {
      setItems(await api.list());
    } catch (err) {
      setError(String(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleCreate = async () => {
    setError(null);
    try {
      await api.create({ name, description, price });
      setName('');
      setDescription('');
      setPrice(0);
      loadItems();
    } catch (err) {
      setError(String(err));
    }
  };

  const handleDelete = async (id: number) => {
    setError(null);
    try {
      await api.remove(id);
      loadItems();
    } catch (err) {
      setError(String(err));
    }
  };

  return (
    <div className="app-shell">
      <header>
        <h1>FF CRUD App</h1>
      </header>

      <section className="card">
        <h2>Create item</h2>
        <label>
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label>
          Description
          <input value={description} onChange={(e) => setDescription(e.target.value)} />
        </label>
        <label>
          Price
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
          />
        </label>
        <button onClick={handleCreate}>Create</button>
      </section>

      {error ? <div className="error">{error}</div> : null}

      <section className="card">
        <h2>Items</h2>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="item-list">
            {items.map((item) => (
              <div className="item-row" key={item.id}>
                <div>
                  <strong>{item.name}</strong>
                  <p>{item.description}</p>
                  <small>Price: {item.price}</small>
                </div>
                <button onClick={() => handleDelete(item.id)}>Delete</button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default App;

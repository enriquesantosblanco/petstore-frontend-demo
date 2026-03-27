import { useState, useEffect } from 'react';
import { getInventory } from '../api/petstore';

export default function InventoryPage() {
  const [inventory, setInventory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getInventory()
      .then(setInventory)
      .catch(() => setError('Failed to load inventory.'))
      .finally(() => setLoading(false));
  }, []);

  const total = inventory
    ? Object.values(inventory).reduce((a, b) => a + b, 0)
    : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Store Inventory</h1>

      {loading && (
        <div className="flex justify-center items-center h-40" data-testid="loading">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent" />
        </div>
      )}

      {error && (
        <div className="bg-red-100 text-red-800 rounded p-4" data-testid="error">
          {error}
        </div>
      )}

      {inventory && (
        <>
          <div
            className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 flex items-center gap-4"
            data-testid="inventory-summary"
          >
            <span className="text-4xl">📦</span>
            <div>
              <p className="text-sm text-blue-600 font-medium">Total Pets in Store</p>
              <p className="text-3xl font-bold text-blue-800" data-testid="inventory-total">
                {total}
              </p>
            </div>
          </div>

          <div
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            data-testid="inventory-grid"
          >
            {Object.entries(inventory).map(([key, count]) => {
              const colorMap = {
                available: 'border-green-300 bg-green-50',
                pending: 'border-yellow-300 bg-yellow-50',
                sold: 'border-red-300 bg-red-50',
              };
              const color = colorMap[key] || 'border-gray-200 bg-white';
              return (
                <div
                  key={key}
                  className={`rounded-xl border-2 p-5 flex flex-col items-center shadow-sm ${color}`}
                  data-testid={`inventory-item-${key}`}
                >
                  <p className="text-sm font-medium text-gray-600 capitalize mb-1">
                    {key}
                  </p>
                  <p className="text-4xl font-bold text-gray-800">{count}</p>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

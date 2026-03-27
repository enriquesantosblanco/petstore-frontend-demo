import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPetsByStatus } from '../api/petstore';
import StatusBadge from '../components/StatusBadge';

const STATUSES = ['available', 'pending', 'sold'];

export default function PetsPage() {
  const [status, setStatus] = useState('available');
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    getPetsByStatus(status)
      .then(setPets)
      .catch(() => setError('Failed to load pets. Please try again.'))
      .finally(() => setLoading(false));
  }, [status]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Find Pets</h1>

      {/* Status filter tabs */}
      <div className="flex gap-2 mb-8" data-testid="status-filter">
        {STATUSES.map((s) => (
          <button
            key={s}
            onClick={() => setStatus(s)}
            data-testid={`filter-${s}`}
            className={`px-4 py-2 rounded-full font-medium capitalize transition-colors ${
              status === s
                ? 'bg-blue-600 text-white shadow'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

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

      {!loading && !error && pets.length === 0 && (
        <p className="text-gray-500 text-center mt-16" data-testid="no-pets">
          No pets found with status <strong>{status}</strong>.
        </p>
      )}

      <div
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        data-testid="pets-grid"
      >
        {pets.map((pet) => (
          <Link
            key={pet.id}
            to={`/pet/${pet.id}`}
            data-testid={`pet-card-${pet.id}`}
            className="bg-white rounded-xl shadow hover:shadow-lg transition-shadow p-5 flex flex-col gap-3"
          >
            {pet.photoUrls?.[0] ? (
              <img
                src={pet.photoUrls[0]}
                alt={pet.name}
                className="w-full h-40 object-cover rounded-lg"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            ) : (
              <div className="w-full h-40 bg-gray-100 rounded-lg flex items-center justify-center text-5xl">
                🐾
              </div>
            )}
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-800">{pet.name}</h2>
              <StatusBadge status={pet.status} />
            </div>
            {pet.category?.name && (
              <p className="text-sm text-gray-500">Category: {pet.category.name}</p>
            )}
            {pet.tags?.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {pet.tags.map((tag) => (
                  <span
                    key={tag.id}
                    className="bg-blue-50 text-blue-600 text-xs px-2 py-0.5 rounded-full"
                  >
                    {tag.name}
                  </span>
                ))}
              </div>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}

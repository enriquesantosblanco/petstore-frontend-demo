import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPetById } from '../api/petstore';
import StatusBadge from '../components/StatusBadge';

export default function PetDetailPage() {
  const { id } = useParams();
  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    getPetById(id)
      .then(setPet)
      .catch(() => setError('Pet not found or failed to load.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64" data-testid="loading">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-red-100 text-red-800 rounded p-4" data-testid="error">
          {error}
        </div>
        <Link to="/" className="mt-4 inline-block text-blue-600 hover:underline">
          ← Back to Pets
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8" data-testid="pet-detail">
      <Link to="/" className="text-blue-600 hover:underline mb-4 inline-block">
        ← Back to Pets
      </Link>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        {pet.photoUrls?.[0] ? (
          <img
            src={pet.photoUrls[0]}
            alt={pet.name}
            className="w-full h-64 object-cover"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
        ) : (
          <div className="w-full h-64 bg-gray-100 flex items-center justify-center text-8xl">
            🐾
          </div>
        )}

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900" data-testid="pet-name">
              {pet.name}
            </h1>
            <StatusBadge status={pet.status} />
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <span className="font-medium text-gray-700">ID:</span> {pet.id}
            </div>
            {pet.category?.name && (
              <div>
                <span className="font-medium text-gray-700">Category:</span>{' '}
                {pet.category.name}
              </div>
            )}
          </div>

          {pet.tags?.length > 0 && (
            <div>
              <h2 className="font-medium text-gray-700 mb-2">Tags</h2>
              <div className="flex flex-wrap gap-2">
                {pet.tags.map((tag) => (
                  <span
                    key={tag.id}
                    className="bg-blue-50 text-blue-600 text-sm px-3 py-1 rounded-full"
                  >
                    {tag.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {pet.photoUrls?.length > 1 && (
            <div>
              <h2 className="font-medium text-gray-700 mb-2">Photos</h2>
              <div className="grid grid-cols-3 gap-2">
                {pet.photoUrls.slice(1).map((url, i) => (
                  <img
                    key={i}
                    src={url}
                    alt={`${pet.name} photo ${i + 2}`}
                    className="w-full h-24 object-cover rounded-lg"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { Plus, ClipboardList, Search } from 'lucide-react';
import PackingListCard from '@/components/packing/PackingListCard';
import CreateListModal from '@/components/packing/CreateListModal';

const STORAGE_KEY = 'melotrip-packing-lists';

export function loadLists() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch { return []; }
}

export function saveLists(lists) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lists));
}

export default function PackingLists() {
  const [lists, setLists] = useState(loadLists);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    saveLists(lists);
  }, [lists]);

  const handleCreate = (data) => {
    const newList = {
      ...data,
      id: crypto.randomUUID(),
      created_date: new Date().toISOString(),
    };
    setLists(prev => [newList, ...prev]);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    setLists(prev => prev.filter(l => l.id !== id));
  };

  const filtered = lists.filter(l =>
    l.title?.toLowerCase().includes(search.toLowerCase()) ||
    l.mountain?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-3 sm:py-4 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <ClipboardList className="w-4 sm:w-5 h-4 sm:h-5 text-emerald-600 flex-shrink-0" />
            <h1 className="text-base sm:text-lg font-bold text-gray-900 truncate">Packing Lists</h1>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-1 sm:gap-2 bg-emerald-500 text-white px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold hover:bg-emerald-600 transition-colors flex-shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">New List</span>
            <span className="sm:hidden">New</span>
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search lists or mountains..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 bg-white"
          />
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <ClipboardList className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-medium">
              {search ? 'No lists found' : 'No packing lists yet'}
            </p>
            {!search && (
              <button
                onClick={() => setShowModal(true)}
                className="mt-4 text-sm text-emerald-600 font-semibold hover:underline"
              >
                Create your first list
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(list => (
              <PackingListCard
                key={list.id}
                list={list}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <CreateListModal
          onClose={() => setShowModal(false)}
          onCreate={handleCreate}
        />
      )}
    </div>
  );
}
import { useState } from 'react';
import { X, Plus, Mountain } from 'lucide-react';

const DEFAULT_CATEGORIES = {
  'Clothing': ['Rain jacket', 'Base layer', 'Hiking pants', 'Warm hat', 'Gloves', 'Socks (extra)'],
  'Shelter': ['Tent', 'Sleeping bag', 'Sleeping pad', 'Groundsheet'],
  'Navigation': ['Map', 'Compass', 'GPS device', 'Extra batteries'],
  'Food & Water': ['Water bottles', 'Water filter', 'Energy bars', 'Camp meals', 'Stove & fuel'],
  'Safety': ['First aid kit', 'Emergency whistle', 'Headlamp', 'Fire starter', 'Emergency blanket'],
  'Hygiene': ['Sunscreen', 'Insect repellent', 'Toilet paper', 'Hand sanitizer'],
  'Gear': ['Trekking poles', 'Backpack', 'Rain cover', 'Gaiters'],
};

export default function CreateListModal({ onClose, onCreate }) {
  const [title, setTitle] = useState('');
  const [mountain, setMountain] = useState('');
  const [tripDate, setTripDate] = useState('');
  const [reminderEnabled, setReminderEnabled] = useState(false);
  const [reminderDate, setReminderDate] = useState('');
  const [selectedCategories, setSelectedCategories] = useState(['Clothing', 'Food & Water', 'Safety']);
  const [notes, setNotes] = useState('');

  const toggleCategory = (cat) => {
    setSelectedCategories(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const handleCreate = () => {
    if (!title.trim() || !mountain.trim()) return;

    const items = [];
    selectedCategories.forEach(cat => {
      DEFAULT_CATEGORIES[cat].forEach(label => {
        items.push({ id: crypto.randomUUID(), label, checked: false, category: cat });
      });
    });

    onCreate({
      title: title.trim(),
      mountain: mountain.trim(),
      trip_date: tripDate || null,
      reminder_enabled: reminderEnabled,
      reminder_date: reminderDate || null,
      items,
      notes: notes.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl w-full sm:w-full max-w-lg max-h-[90vh] sm:max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-gray-100 sticky top-0 bg-white">
          <div className="flex items-center gap-2">
            <Mountain className="w-5 h-5 text-emerald-600" />
            <h2 className="text-lg font-bold text-gray-900">New Packing List</h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 p-4 sm:p-5 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">List Title *</label>
            <input
              type="text"
              placeholder="e.g. Pulag Adventure 2026"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Mountain / Destination *</label>
            <input
              type="text"
              placeholder="e.g. Mt. Pulag, Benguet"
              value={mountain}
              onChange={e => setMountain(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Trip Date</label>
            <input
              type="date"
              value={tripDate}
              onChange={e => setTripDate(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
          </div>

          {/* Reminder */}
          <div className="bg-gray-50 rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="reminder"
                checked={reminderEnabled}
                onChange={e => setReminderEnabled(e.target.checked)}
                className="w-4 h-4 accent-emerald-500"
              />
              <label htmlFor="reminder" className="text-sm font-semibold text-gray-700 cursor-pointer">Enable Reminder</label>
            </div>
            {reminderEnabled && (
              <div>
                <label className="block text-xs text-gray-500 mb-1">Remind me on</label>
                <input
                  type="date"
                  value={reminderDate}
                  onChange={e => setReminderDate(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 bg-white"
                />
              </div>
            )}
          </div>

          {/* Category selector */}
          <div>
            <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">Pre-load Categories</label>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {Object.keys(DEFAULT_CATEGORIES).map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => toggleCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                    selectedCategories.includes(cat)
                      ? 'bg-emerald-500 text-white border-emerald-500'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-emerald-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Notes</label>
            <textarea
              rows={3}
              placeholder="Any additional notes for this trip..."
              value={notes}
              onChange={e => setNotes(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 resize-none"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-gray-100 flex gap-3 sticky bottom-0 bg-white">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button
            onClick={handleCreate}
            disabled={!title.trim() || !mountain.trim()}
            className="flex-1 py-2.5 rounded-xl bg-emerald-500 text-white text-sm font-semibold hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Create List
          </button>
        </div>
      </div>
    </div>
  );
}
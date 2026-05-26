import { useState, useEffect } from 'react';
import { ArrowLeft, Plus, Bell, BellOff, Trash2, Mountain, Calendar, StickyNote, Check } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { loadLists, saveLists } from '@/pages/PackingLists';

const CATEGORIES = ['Clothing','Shelter','Navigation','Food & Water','Safety','Hygiene','Gear','Other'];

export default function PackingListDetail() {
  const { id } = useParams();
  const [lists, setLists] = useState(loadLists);
  const [newItem, setNewItem] = useState('');
  const [newItemCategory, setNewItemCategory] = useState('Other');
  const [addingItem, setAddingItem] = useState(false);

  const list = lists.find(l => l.id === id);

  const updateList = (updated) => {
    const newLists = lists.map(l => l.id === id ? { ...l, ...updated } : l);
    setLists(newLists);
    saveLists(newLists);
  };

  if (!list) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
        <p className="text-gray-500 mb-4">List not found.</p>
        <Link to="/packing" className="text-emerald-600 font-semibold text-sm hover:underline">
          Back to Lists
        </Link>
      </div>
    );
  }

  const items = list.items || [];
  const checked = items.filter(i => i.checked).length;
  const pct = items.length > 0 ? Math.round((checked / items.length) * 100) : 0;

  const toggleItem = (itemId) => {
    const updated = items.map(i => i.id === itemId ? { ...i, checked: !i.checked } : i);
    updateList({ items: updated });
  };

  const deleteItem = (itemId) => {
    const updated = items.filter(i => i.id !== itemId);
    updateList({ items: updated });
  };

  const addItem = () => {
    if (!newItem.trim()) return;
    const updated = [...items, {
      id: crypto.randomUUID(),
      label: newItem.trim(),
      checked: false,
      category: newItemCategory,
    }];
    updateList({ items: updated });
    setNewItem('');
    setAddingItem(false);
  };

  const toggleReminder = () => {
    updateList({ reminder_enabled: !list.reminder_enabled });
  };

  const grouped = CATEGORIES.reduce((acc, cat) => {
    const catItems = items.filter(i => i.category === cat);
    if (catItems.length > 0) acc[cat] = catItems;
    return acc;
  }, {});

  const isOverdue = list.reminder_enabled && list.reminder_date && new Date(list.reminder_date) < new Date();
  const isDueToday = list.reminder_enabled && list.reminder_date &&
    new Date(list.reminder_date).toDateString() === new Date().toDateString();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-3 sm:py-4">
          <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
            <Link to="/packing" className="text-gray-400 hover:text-gray-700 transition-colors flex-shrink-0">
              <ArrowLeft className="w-4 sm:w-5 h-4 sm:h-5" />
            </Link>
            <div className="flex-1 min-w-0">
              <h1 className="font-bold text-gray-900 text-sm sm:text-base truncate">{list.title}</h1>
              <div className="flex items-center gap-1 text-emerald-600 text-xs sm:text-sm">
                <Mountain className="w-3 sm:w-3.5 h-3 sm:h-3.5 flex-shrink-0" />
                <span className="truncate">{list.mountain}</span>
              </div>
            </div>
            <button
              onClick={toggleReminder}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                list.reminder_enabled
                  ? 'bg-emerald-50 text-emerald-600 border-emerald-300'
                  : 'bg-gray-50 text-gray-500 border-gray-200 hover:border-emerald-300'
              }`}
            >
              {list.reminder_enabled ? <Bell className="w-3.5 h-3.5" /> : <BellOff className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{list.reminder_enabled ? 'Reminder On' : 'Reminder Off'}</span>
            </button>
          </div>

          {/* Progress bar */}
          <div className="mt-2 sm:mt-3">
            <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
              <span>{checked} of {items.length} items packed</span>
              <span className="font-bold text-emerald-600">{pct}%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div
                className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-4 sm:py-5 space-y-3 sm:space-y-4">
        {/* Meta info */}
        <div className="flex flex-wrap gap-2 sm:gap-3 text-xs sm:text-sm">
          {list.trip_date && (
            <div className="flex items-center gap-1 sm:gap-1.5 text-gray-600 bg-white border border-gray-200 rounded-lg px-2 sm:px-3 py-1.5">
              <Calendar className="w-4 h-4 text-emerald-500" />
              <span>Trip: {new Date(list.trip_date).toLocaleDateString()}</span>
            </div>
          )}
          {list.reminder_enabled && list.reminder_date && (
            <div className={`flex items-center gap-1 sm:gap-1.5 rounded-lg px-2 sm:px-3 py-1.5 border text-xs sm:text-sm font-medium ${
              isOverdue ? 'text-red-600 bg-red-50 border-red-200' :
              isDueToday ? 'text-amber-600 bg-amber-50 border-amber-200' :
              'text-gray-600 bg-white border-gray-200'
            }`}>
              <Bell className="w-4 h-4" />
              <span>
                {isOverdue ? 'Overdue: ' : isDueToday ? 'Today: ' : 'Reminder: '}
                {new Date(list.reminder_date).toLocaleDateString()}
              </span>
            </div>
          )}
        </div>

        {/* Notes */}
        {list.notes && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-2">
            <StickyNote className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800">{list.notes}</p>
          </div>
        )}

        {/* All done banner */}
        {pct === 100 && items.length > 0 && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
              <Check className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="font-bold text-emerald-700 text-sm">All packed!</p>
              <p className="text-xs text-emerald-600">You are ready for your trip to {list.mountain}.</p>
            </div>
          </div>
        )}

        {/* Items by category */}
        {Object.entries(grouped).map(([cat, catItems]) => (
          <div key={cat} className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
            <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
              <span className="text-sm font-bold text-gray-700">{cat}</span>
              <span className="text-xs text-gray-400">{catItems.filter(i => i.checked).length}/{catItems.length}</span>
            </div>
            <div className="divide-y divide-gray-50">
              {catItems.map(item => (
                <div key={item.id} className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors group">
                  <button onClick={() => toggleItem(item.id)} className="flex-shrink-0">
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                      item.checked ? 'bg-emerald-500 border-emerald-500' : 'border-gray-300 hover:border-emerald-400'
                    }`}>
                      {item.checked && <Check className="w-3 h-3 text-white" />}
                    </div>
                  </button>
                  <span className={`flex-1 text-sm transition-all ${item.checked ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                    {item.label}
                  </span>
                  <button
                    onClick={() => deleteItem(item.id)}
                    className="text-gray-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Add item */}
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
          {addingItem ? (
            <div className="p-4 space-y-3">
              <input
                type="text"
                placeholder="Item name..."
                value={newItem}
                onChange={e => setNewItem(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addItem()}
                autoFocus
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
              <select
                value={newItemCategory}
                onChange={e => setNewItemCategory(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 bg-white"
              >
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
              <div className="flex gap-2">
                <button
                  onClick={() => { setAddingItem(false); setNewItem(''); }}
                  className="flex-1 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={addItem}
                  disabled={!newItem.trim()}
                  className="flex-1 py-2 rounded-xl bg-emerald-500 text-white text-sm font-semibold hover:bg-emerald-600 disabled:opacity-50 transition-colors"
                >
                  Add Item
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setAddingItem(true)}
              className="w-full flex items-center gap-2 px-4 py-4 text-sm text-gray-400 hover:text-emerald-600 hover:bg-gray-50 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add custom item
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
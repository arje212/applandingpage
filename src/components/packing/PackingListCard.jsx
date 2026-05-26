import { Mountain, Calendar, Bell, Trash2, CheckSquare, Square, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PackingListCard({ list, onDelete }) {
  const total = list.items?.length || 0;
  const checked = list.items?.filter(i => i.checked).length || 0;
  const pct = total > 0 ? Math.round((checked / total) * 100) : 0;

  const isOverdue = list.reminder_enabled && list.reminder_date && new Date(list.reminder_date) < new Date();
  const isDueToday = list.reminder_enabled && list.reminder_date &&
    new Date(list.reminder_date).toDateString() === new Date().toDateString();

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-5 hover:shadow-md hover:border-emerald-300 transition-all duration-200">
      <div className="flex items-start justify-between gap-2 sm:gap-3 mb-3">
        <Link to={`/packing/${list.id}`} className="flex-1 min-w-0">
          <h3 className="font-bold text-gray-900 text-sm sm:text-base truncate">{list.title}</h3>
          <div className="flex items-center gap-1 text-emerald-600 text-xs sm:text-sm mt-0.5">
            <Mountain className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate">{list.mountain}</span>
          </div>
        </Link>
        <button
          onClick={() => onDelete(list.id)}
          className="text-gray-400 hover:text-red-500 transition-colors p-1 flex-shrink-0"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Progress */}
      <div className="mb-3">
        <div className="flex items-center justify-between text-xs text-gray-500 mb-1 gap-2">
          <span className="truncate">{checked} / {total} packed</span>
          <span className="font-semibold text-emerald-600 flex-shrink-0">{pct}%</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2">
          <div
            className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-gray-400 flex-wrap gap-1.5 sm:gap-2">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-wrap">
          {list.trip_date && (
            <span className="flex items-center gap-0.5 truncate">
              <Calendar className="w-3 sm:w-3.5 h-3 sm:h-3.5 flex-shrink-0" />
              {new Date(list.trip_date).toLocaleDateString()}
            </span>
          )}
          {list.reminder_enabled && list.reminder_date && (
            <span className={`flex items-center gap-0.5 font-medium whitespace-nowrap ${isOverdue ? 'text-red-500' : isDueToday ? 'text-amber-500' : 'text-gray-400'}`}>
              <Bell className="w-3 sm:w-3.5 h-3 sm:h-3.5 flex-shrink-0" />
              {isDueToday ? 'Today' : isOverdue ? 'Overdue' : new Date(list.reminder_date).toLocaleDateString()}
            </span>
          )}
        </div>
        <Link to={`/packing/${list.id}`} className="flex items-center gap-1 text-emerald-600 font-semibold hover:text-emerald-700 flex-shrink-0">
          <span className="hidden sm:inline">Open</span> <ChevronRight className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
        </Link>
      </div>
    </div>
  );
}
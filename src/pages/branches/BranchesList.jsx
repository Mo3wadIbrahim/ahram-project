import { useState, useMemo, useDeferredValue } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { Store, Plus, Search, Edit2, Trash2, Eye, X, MapPin } from 'lucide-react';
import { deleteBranch } from '../../redux/slices/branchesSlice';
import { IS_READ_ONLY } from '../../config';

function isNumericValue(val) {
  return val !== '' && val != null && val !== 'missing' && !Number.isNaN(Number(val));
}

function formatManager(manager) {
  if (!manager || !manager.name || manager.name === 'missing') {
    return 'missing';
  }
  if (manager.number && manager.number !== 'missing') {
    return `${manager.name} (${manager.number})`;
  }
  return manager.name;
}

export default function BranchesList() {
  const branches = useSelector(state => state.branches.data);
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedArea, setSelectedArea] = useState('all');
  const deferredSearch = useDeferredValue(searchTerm);

  const handleDelete = (id) => {
    if (IS_READ_ONLY) return;
    if (window.confirm('Are you sure you want to delete this branch?')) {
      dispatch(deleteBranch(id));
    }
  };

  const areaOptions = useMemo(() => {
    const counts = new Map();
    for (const branch of branches) {
      for (const a of branch.area || []) {
        const key = String(a).trim();
        if (key) {
          counts.set(key, (counts.get(key) || 0) + 1);
        }
      }
    }
    return [...counts.entries()].sort((a, b) => {
      if (a[0] === 'missing') return 1;
      if (b[0] === 'missing') return -1;
      return b[1] - a[1];
    });
  }, [branches]);

  const filteredBranches = useMemo(() => {
    const query = deferredSearch.trim().toLowerCase();
    return branches.filter(branch => {
      const matchesArea =
        selectedArea === 'all' ||
        branch.area?.some(a => String(a).trim() === selectedArea);

      if (!matchesArea) return false;
      if (!query) return true;

      return (
        String(branch.branchName ?? '').toLowerCase().includes(query) ||
        String(branch.address ?? '').toLowerCase().includes(query) ||
        String(branch.comments ?? '').toLowerCase().includes(query) ||
        branch.area?.some(a => String(a).toLowerCase().includes(query)) ||
        String(branch.areaManager?.name ?? '').toLowerCase().includes(query) ||
        String(branch.areaManager?.number ?? '').toLowerCase().includes(query) ||
        String(branch.regionalManager?.name ?? '').toLowerCase().includes(query) ||
        String(branch.regionalManager?.number ?? '').toLowerCase().includes(query)
      );
    });
  }, [branches, deferredSearch, selectedArea]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2.5">
            <Store className="w-6 h-6 text-emerald-600 dark:text-emerald-400" /> Branches &amp; Stores
          </h1>
          <p className="text-sm text-gray-500 dark:text-slate-400 mt-0.5">
            Showing {filteredBranches.length} of {branches.length} stores across Egypt
          </p>
        </div>
        {IS_READ_ONLY ? (
          <button
            type="button"
            disabled
            title="Disabled in read-only mode"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-emerald-600 opacity-50 cursor-not-allowed self-start sm:self-auto"
          >
            <Plus className="w-4 h-4 mr-2" /> Add Branch
          </button>
        ) : (
          <Link
            to="/stores/new"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 transition-colors self-start sm:self-auto"
          >
            <Plus className="w-4 h-4 mr-2" /> Add Branch
          </Link>
        )}
      </div>

      <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-sm rounded-xl p-6 transition-colors">
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-lg">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400 dark:text-slate-500" />
            </div>
            <input
              type="text"
              className="block w-full pl-9 pr-9 py-2 border border-gray-300 dark:border-slate-700 rounded-lg leading-5 bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 placeholder-gray-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm transition-colors"
              placeholder="Search branches by name, address, area, or manager..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                aria-label="Clear search"
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gray-400 dark:text-slate-500 hidden sm:block" />
            <select
              aria-label="Filter by area"
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value)}
              className="block w-full sm:w-auto py-2 pl-3 pr-8 border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
            >
              <option value="all">All Areas ({branches.length})</option>
              {areaOptions.map(([areaName, count]) => (
                <option key={areaName} value={areaName}>
                  {areaName === 'missing' ? 'Unassigned (missing)' : areaName} ({count})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredBranches.map((branch) => (
            <div
              key={branch.id}
              className="bg-white dark:bg-slate-800/60 border border-gray-200 dark:border-slate-700/80 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 flex flex-col"
            >
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{branch.branchName}</h3>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <Link
                      to={`/stores/${branch.id}`}
                      title="View branch"
                      aria-label={`View ${branch.branchName}`}
                      className="text-gray-400 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>
                    {IS_READ_ONLY ? (
                      <button
                        type="button"
                        disabled
                        title="Edit disabled (Read-only mode)"
                        aria-label={`Edit ${branch.branchName} (disabled)`}
                        className="text-gray-400 dark:text-slate-500 opacity-40 cursor-not-allowed"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                    ) : (
                      <Link
                        to={`/stores/edit/${branch.id}`}
                        title="Edit branch"
                        aria-label={`Edit ${branch.branchName}`}
                        className="text-gray-400 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Link>
                    )}
                    <button
                      type="button"
                      disabled={IS_READ_ONLY}
                      onClick={() => handleDelete(branch.id)}
                      title={IS_READ_ONLY ? 'Delete disabled (Read-only mode)' : 'Delete branch'}
                      aria-label={`Delete ${branch.branchName}`}
                      className="text-gray-400 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:text-gray-400 dark:disabled:hover:text-slate-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="mt-4 space-y-2 text-sm text-gray-600 dark:text-slate-300 flex-1">
                  <p className="line-clamp-2">
                    <strong className="text-gray-800 dark:text-slate-200">Address:</strong> {branch.address || 'missing'}
                  </p>
                  <p>
                    <strong className="text-gray-800 dark:text-slate-200">Hours:</strong> {branch.workTime || 'missing'}
                  </p>
                  <p>
                    <strong className="text-gray-800 dark:text-slate-200">Min. Order:</strong>{' '}
                    {isNumericValue(branch.minimumOrder) ? `EGP ${Number(branch.minimumOrder).toFixed(2)}` : 'missing'} &middot;{' '}
                    <strong className="text-gray-800 dark:text-slate-200">Delivery:</strong>{' '}
                    {isNumericValue(branch.deliveryFees) ? `EGP ${Number(branch.deliveryFees).toFixed(2)}` : 'missing'}
                  </p>
                  <p>
                    <strong className="text-gray-800 dark:text-slate-200">Area Manager:</strong> {formatManager(branch.areaManager)}
                  </p>
                  <p>
                    <strong className="text-gray-800 dark:text-slate-200">Regional Manager:</strong> {formatManager(branch.regionalManager)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-3 mt-3 border-t border-gray-100 dark:border-slate-700/60">
                  {branch.area?.slice(0, 3).map((loc, i) => (
                    <span
                      key={i}
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        loc === 'missing'
                          ? 'bg-gray-100 dark:bg-slate-700/70 text-gray-500 dark:text-slate-400 italic'
                          : 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300'
                      }`}
                    >
                      {loc}
                    </span>
                  ))}
                  {branch.area?.length > 3 && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-slate-700 text-gray-800 dark:text-slate-200">
                      +{branch.area.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
          {filteredBranches.length === 0 && (
            <div className="col-span-full py-12 text-center text-gray-500 dark:text-slate-400">
              No branches found matching your search.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

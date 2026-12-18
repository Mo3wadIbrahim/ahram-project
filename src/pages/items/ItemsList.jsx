import { useState, useMemo, useDeferredValue } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { Package, Plus, Search, Edit2, Trash2, Eye, X, ArrowUpDown } from 'lucide-react';
import { deleteItem } from '../../redux/slices/itemsSlice';
import { IS_READ_ONLY } from '../../config';

function isNumericValue(val) {
  return val !== '' && val != null && val !== 'missing' && !Number.isNaN(Number(val));
}

export default function ItemsList() {
  const items = useSelector(state => state.items.data);
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const deferredSearch = useDeferredValue(searchTerm);

  const handleDelete = (id) => {
    if (IS_READ_ONLY) return;
    if (window.confirm('Are you sure you want to delete this item?')) {
      dispatch(deleteItem(id));
    }
  };

  const filteredItems = useMemo(() => {
    const query = deferredSearch.trim().toLowerCase();
    const matched = !query
      ? items
      : items.filter(item =>
          String(item.itemName ?? '').toLowerCase().includes(query) ||
          String(item.itemCode ?? '').toLowerCase().includes(query) ||
          String(item.comments ?? '').toLowerCase().includes(query)
        );

    if (sortBy === 'default') return matched;

    return [...matched].sort((a, b) => {
      if (sortBy === 'name-asc') {
        return String(a.itemName ?? '').localeCompare(String(b.itemName ?? ''));
      }
      if (sortBy === 'price-asc' || sortBy === 'price-desc') {
        const pa = isNumericValue(a.itemPrice) ? Number(a.itemPrice) : Infinity;
        const pb = isNumericValue(b.itemPrice) ? Number(b.itemPrice) : Infinity;
        return sortBy === 'price-asc' ? pa - pb : (pb === Infinity ? -1 : pa === Infinity ? 1 : pb - pa);
      }
      if (sortBy === 'abv-desc') {
        const aa = isNumericValue(a.alcoholPercentage) ? Number(a.alcoholPercentage) : -1;
        const ab = isNumericValue(b.alcoholPercentage) ? Number(b.alcoholPercentage) : -1;
        return ab - aa;
      }
      return 0;
    });
  }, [items, deferredSearch, sortBy]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2.5">
            <Package className="w-6 h-6 text-blue-600 dark:text-blue-400" /> Items Inventory
          </h1>
          <p className="text-sm text-gray-500 dark:text-slate-400 mt-0.5">
            Showing {filteredItems.length} of {items.length} catalog items
          </p>
        </div>
        {IS_READ_ONLY ? (
          <button
            type="button"
            disabled
            title="Disabled in read-only mode"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 opacity-50 cursor-not-allowed self-start sm:self-auto"
          >
            <Plus className="w-4 h-4 mr-2" /> Add Item
          </button>
        ) : (
          <Link
            to="/items/new"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors self-start sm:self-auto"
          >
            <Plus className="w-4 h-4 mr-2" /> Add Item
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
              className="block w-full pl-9 pr-9 py-2 border border-gray-300 dark:border-slate-700 rounded-lg leading-5 bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 placeholder-gray-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors"
              placeholder="Search items by name, code, or comments..."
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
            <ArrowUpDown className="w-4 h-4 text-gray-400 dark:text-slate-500 hidden sm:block" />
            <select
              aria-label="Sort items"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="block w-full sm:w-auto py-2 pl-3 pr-8 border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            >
              <option value="default">Sort: Catalog Order</option>
              <option value="name-asc">Name: A → Z</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="abv-desc">Alcohol %: High → Low</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-slate-800">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-800">
            <thead className="bg-gray-50 dark:bg-slate-800/70">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider">Item Details</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider">Price</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider">Units</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider">Alcohol %</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider">Comments</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-slate-900 divide-y divide-gray-200 dark:divide-slate-800">
              {filteredItems.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900 dark:text-slate-100">{item.itemName}</div>
                    <div className="text-xs text-gray-500 dark:text-slate-400 font-mono mt-0.5">{item.itemCode}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-slate-100">
                    {isNumericValue(item.itemPrice) ? (
                      `EGP ${Number(item.itemPrice).toFixed(2)}`
                    ) : (
                      <span className="text-gray-400 dark:text-slate-500 italic font-normal">missing</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-slate-200">
                    {isNumericValue(item.units) ? (
                      item.units
                    ) : (
                      <span className="text-gray-400 dark:text-slate-500 italic">missing</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-slate-300">
                    {isNumericValue(item.alcoholPercentage) ? (
                      `${item.alcoholPercentage}%`
                    ) : (
                      <span className="text-gray-400 dark:text-slate-500 italic">missing</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-slate-400 max-w-xs truncate">
                    {item.comments && item.comments !== 'missing' ? (
                      item.comments
                    ) : (
                      <span className="text-gray-400 dark:text-slate-500 italic">missing</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end gap-2.5">
                      <Link
                        to={`/items/${item.id}`}
                        title="View item"
                        aria-label={`View ${item.itemName}`}
                        className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      {IS_READ_ONLY ? (
                        <button
                          type="button"
                          disabled
                          title="Edit disabled (Read-only mode)"
                          aria-label={`Edit ${item.itemName} (disabled)`}
                          className="text-emerald-600 dark:text-emerald-400 opacity-40 cursor-not-allowed"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                      ) : (
                        <Link
                          to={`/items/edit/${item.id}`}
                          title="Edit item"
                          aria-label={`Edit ${item.itemName}`}
                          className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </Link>
                      )}
                      <button
                        type="button"
                        disabled={IS_READ_ONLY}
                        onClick={() => handleDelete(item.id)}
                        title={IS_READ_ONLY ? 'Delete disabled (Read-only mode)' : 'Delete item'}
                        aria-label={`Delete ${item.itemName}`}
                        className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:text-red-600 dark:disabled:hover:text-red-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredItems.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-6 py-10 text-center text-gray-500 dark:text-slate-400">
                    No items found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

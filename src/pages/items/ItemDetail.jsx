import { useSelector } from 'react-redux';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Edit2, Package } from 'lucide-react';
import { IS_READ_ONLY } from '../../config';

function isNumericValue(val) {
  return val !== '' && val != null && val !== 'missing' && !Number.isNaN(Number(val));
}

export default function ItemDetail() {
  const { id } = useParams();
  const item = useSelector(state => state.items.data.find(i => i.id === id));

  if (!item) {
    return <Navigate to="/items" replace />;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Link to="/items" className="text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-200 transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Package className="w-6 h-6 text-blue-600 dark:text-blue-400" /> Item Details
          </h1>
        </div>
        {IS_READ_ONLY ? (
          <button
            type="button"
            disabled
            title="Disabled in read-only mode"
            className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg shadow-sm text-sm font-medium text-gray-700 dark:text-slate-200 bg-white dark:bg-slate-800 opacity-50 cursor-not-allowed"
          >
            <Edit2 className="w-4 h-4 mr-2" /> Edit
          </button>
        ) : (
          <Link
            to={`/items/edit/${item.id}`}
            className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg shadow-sm text-sm font-medium text-gray-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
          >
            <Edit2 className="w-4 h-4 mr-2" /> Edit
          </Link>
        )}
      </div>

      <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-sm overflow-hidden rounded-xl transition-colors">
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-semibold text-gray-900 dark:text-white">
            {item.itemName}
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500 dark:text-slate-400 font-mono">
            Code: {item.itemCode}
          </p>
        </div>
        <div className="border-t border-gray-200 dark:border-slate-800 px-4 py-5 sm:p-0">
          <dl className="sm:divide-y sm:divide-gray-200 dark:sm:divide-slate-800">
            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500 dark:text-slate-400">Price</dt>
              <dd className="mt-1 text-sm text-gray-900 dark:text-slate-100 sm:mt-0 sm:col-span-2">
                {isNumericValue(item.itemPrice) ? `EGP ${Number(item.itemPrice).toFixed(2)}` : 'missing'}
              </dd>
            </div>
            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500 dark:text-slate-400">Units</dt>
              <dd className="mt-1 text-sm text-gray-900 dark:text-slate-100 sm:mt-0 sm:col-span-2">
                {isNumericValue(item.units) ? item.units : 'missing'}
              </dd>
            </div>
            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500 dark:text-slate-400">Alcohol Percentage</dt>
              <dd className="mt-1 text-sm text-gray-900 dark:text-slate-100 sm:mt-0 sm:col-span-2">
                {isNumericValue(item.alcoholPercentage) ? `${item.alcoholPercentage}%` : 'missing'}
              </dd>
            </div>
            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500 dark:text-slate-400">Comments</dt>
              <dd className="mt-1 text-sm text-gray-900 dark:text-slate-100 sm:mt-0 sm:col-span-2">
                {item.comments || 'missing'}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

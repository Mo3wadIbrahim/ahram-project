import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Package, Store, Layers, Plus, MapPin, ArrowRight } from 'lucide-react';
import { IS_READ_ONLY } from '../config';

function isNumericValue(val) {
  return val !== '' && val != null && val !== 'missing' && !Number.isNaN(Number(val));
}

export default function Dashboard() {
  const items = useSelector(state => state.items.data);
  const branches = useSelector(state => state.branches.data);

  const { totalUnits, areasCount, recentItems, recentBranches } = useMemo(() => {
    const unitsSum = items.reduce(
      (sum, item) => sum + (isNumericValue(item.units) ? Number(item.units) : 0),
      0
    );
    const uniqueAreas = new Set(
      branches
        .flatMap(b => b.area || [])
        .filter(a => a && String(a).toLowerCase() !== 'missing')
    ).size;

    return {
      totalUnits: unitsSum,
      areasCount: uniqueAreas,
      recentItems: items.slice(-5).reverse(),
      recentBranches: branches.slice(-5).reverse(),
    };
  }, [items, branches]);

  const stats = [
    {
      name: 'Total Items',
      value: items.length,
      to: '/items',
      icon: Package,
      color: 'text-blue-600 dark:text-blue-400',
      bg: 'bg-blue-100 dark:bg-blue-950/70',
    },
    {
      name: 'Total Units',
      value: totalUnits.toLocaleString(),
      to: '/items',
      icon: Layers,
      color: 'text-indigo-600 dark:text-indigo-400',
      bg: 'bg-indigo-100 dark:bg-indigo-950/70',
    },
    {
      name: 'Total Branches',
      value: branches.length,
      to: '/stores',
      icon: Store,
      color: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-emerald-100 dark:bg-emerald-950/70',
    },
    {
      name: 'Covered Areas',
      value: areasCount,
      to: '/stores',
      icon: MapPin,
      color: 'text-purple-600 dark:text-purple-400',
      bg: 'bg-purple-100 dark:bg-purple-950/70',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
          <p className="text-sm text-gray-500 dark:text-slate-400 mt-0.5">
            Drinkies Hub catalog &amp; nationwide store operations summary
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {IS_READ_ONLY ? (
            <>
              <button
                type="button"
                disabled
                title="Disabled in read-only mode"
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 opacity-50 cursor-not-allowed"
              >
                <Plus className="w-4 h-4 mr-2" /> Add Item
              </button>
              <button
                type="button"
                disabled
                title="Disabled in read-only mode"
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-emerald-600 opacity-50 cursor-not-allowed"
              >
                <Plus className="w-4 h-4 mr-2" /> Add Branch
              </button>
            </>
          ) : (
            <>
              <Link
                to="/items/new"
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4 mr-2" /> Add Item
              </Link>
              <Link
                to="/stores/new"
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 transition-colors"
              >
                <Plus className="w-4 h-4 mr-2" /> Add Branch
              </Link>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.name}
            to={stat.to}
            className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-md rounded-xl transition-all group"
          >
            <div className="p-5">
              <div className="flex items-center">
                <div className={`flex-shrink-0 rounded-lg p-3 ${stat.bg} group-hover:scale-105 transition-transform`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} aria-hidden="true" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 dark:text-slate-400 truncate">{stat.name}</dt>
                    <dd className="text-2xl font-semibold text-gray-900 dark:text-white">{stat.value}</dd>
                  </dl>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-sm rounded-xl p-6 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Items</h2>
            <Link
              to="/items"
              className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="flow-root">
            <ul className="-my-4 divide-y divide-gray-200 dark:divide-slate-800">
              {recentItems.map((item) => (
                <li key={item.id} className="py-4 flex items-center space-x-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-slate-100 truncate">{item.itemName}</p>
                    <p className="text-sm text-gray-500 dark:text-slate-400 truncate">
                      {item.itemCode} &middot;{' '}
                      {isNumericValue(item.itemPrice) ? `EGP ${Number(item.itemPrice).toFixed(2)}` : 'Price: missing'} &middot;{' '}
                      {isNumericValue(item.units) ? `${item.units} units` : 'Units: missing'}
                    </p>
                  </div>
                  <div>
                    <Link
                      to={`/items/${item.id}`}
                      className="inline-flex items-center shadow-sm px-3 py-1 border border-gray-300 dark:border-slate-700 text-xs font-medium rounded-full text-gray-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
                    >
                      View
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-sm rounded-xl p-6 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Branches</h2>
            <Link
              to="/stores"
              className="inline-flex items-center gap-1 text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="flow-root">
            <ul className="-my-4 divide-y divide-gray-200 dark:divide-slate-800">
              {recentBranches.map((branch) => (
                <li key={branch.id} className="py-4 flex items-center space-x-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-slate-100 truncate">{branch.branchName}</p>
                    <p className="text-sm text-gray-500 dark:text-slate-400 truncate">{branch.address}</p>
                  </div>
                  <div>
                    <Link
                      to={`/stores/${branch.id}`}
                      className="inline-flex items-center shadow-sm px-3 py-1 border border-gray-300 dark:border-slate-700 text-xs font-medium rounded-full text-gray-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
                    >
                      View
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

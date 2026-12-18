import { useSelector } from 'react-redux';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Edit2, Store, Phone, ExternalLink } from 'lucide-react';
import { IS_READ_ONLY } from '../../config';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import 'leaflet/dist/leaflet.css';

const defaultMarkerIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

function isNumericValue(val) {
  return val !== '' && val != null && val !== 'missing' && !Number.isNaN(Number(val));
}

export default function BranchDetail() {
  const { id } = useParams();
  const branch = useSelector(state => state.branches.data.find(b => b.id === id));

  if (!branch) {
    return <Navigate to="/stores" replace />;
  }

  const latNum = Number(branch.lat);
  const lngNum = Number(branch.lng);
  const hasLocation =
    branch.lat !== '' &&
    branch.lat != null &&
    branch.lat !== 'missing' &&
    branch.lng !== '' &&
    branch.lng != null &&
    branch.lng !== 'missing' &&
    Number.isFinite(latNum) &&
    Number.isFinite(lngNum);

  const renderManager = (manager) => {
    if (!manager || !manager.name || manager.name === 'missing') {
      return 'missing';
    }
    return (
      <div className="flex flex-wrap items-center gap-3">
        <span className="font-medium">{manager.name}</span>
        {manager.number && manager.number !== 'missing' ? (
          <a
            href={`tel:${manager.number}`}
            className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300"
          >
            <Phone className="w-3.5 h-3.5" />
            {manager.number}
          </a>
        ) : (
          <span className="text-gray-400 dark:text-slate-500 italic">missing</span>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Link to="/stores" className="text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-200 transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Store className="w-6 h-6 text-emerald-600 dark:text-emerald-400" /> Branch Details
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
            to={`/stores/edit/${branch.id}`}
            className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg shadow-sm text-sm font-medium text-gray-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
          >
            <Edit2 className="w-4 h-4 mr-2" /> Edit
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-sm overflow-hidden rounded-xl transition-colors">
          <div className="px-4 py-5 sm:px-6">
            <h3 className="text-lg leading-6 font-semibold text-gray-900 dark:text-white">
              {branch.branchName}
            </h3>
            <p className="mt-1 max-w-2xl text-sm text-gray-500 dark:text-slate-400">
              {branch.address}
            </p>
          </div>
          <div className="border-t border-gray-200 dark:border-slate-800 px-4 py-5 sm:p-0">
            <dl className="sm:divide-y sm:divide-gray-200 dark:sm:divide-slate-800">
              <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-gray-500 dark:text-slate-400">Address</dt>
                <dd className="mt-1 text-sm text-gray-900 dark:text-slate-100 sm:mt-0 sm:col-span-2">{branch.address || 'missing'}</dd>
              </div>
              <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-gray-500 dark:text-slate-400">Work Time</dt>
                <dd className="mt-1 text-sm text-gray-900 dark:text-slate-100 sm:mt-0 sm:col-span-2">{branch.workTime || 'missing'}</dd>
              </div>
              <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-gray-500 dark:text-slate-400">Minimum Order</dt>
                <dd className="mt-1 text-sm text-gray-900 dark:text-slate-100 sm:mt-0 sm:col-span-2">
                  {isNumericValue(branch.minimumOrder) ? `EGP ${Number(branch.minimumOrder).toFixed(2)}` : 'missing'}
                </dd>
              </div>
              <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-gray-500 dark:text-slate-400">Delivery Fees</dt>
                <dd className="mt-1 text-sm text-gray-900 dark:text-slate-100 sm:mt-0 sm:col-span-2">
                  {isNumericValue(branch.deliveryFees) ? `EGP ${Number(branch.deliveryFees).toFixed(2)}` : 'missing'}
                </dd>
              </div>
              <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-gray-500 dark:text-slate-400">Area</dt>
                <dd className="mt-1 text-sm text-gray-900 dark:text-slate-100 sm:mt-0 sm:col-span-2">
                  {branch.area?.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {branch.area.map((loc, i) => (
                        <span
                          key={i}
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            loc === 'missing'
                              ? 'bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-slate-400 italic'
                              : 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300'
                          }`}
                        >
                          {loc}
                        </span>
                      ))}
                    </div>
                  ) : (
                    'missing'
                  )}
                </dd>
              </div>
              <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-gray-500 dark:text-slate-400">Area Manager</dt>
                <dd className="mt-1 text-sm text-gray-900 dark:text-slate-100 sm:mt-0 sm:col-span-2">
                  {renderManager(branch.areaManager)}
                </dd>
              </div>
              <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-gray-500 dark:text-slate-400">Regional Manager</dt>
                <dd className="mt-1 text-sm text-gray-900 dark:text-slate-100 sm:mt-0 sm:col-span-2">
                  {renderManager(branch.regionalManager)}
                </dd>
              </div>
              <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-gray-500 dark:text-slate-400">Comments</dt>
                <dd className="mt-1 text-sm text-gray-900 dark:text-slate-100 sm:mt-0 sm:col-span-2">{branch.comments || 'missing'}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Map Section — isolated stacking context prevents Leaflet panes from overlapping sticky Header */}
        <div className="flex flex-col gap-3">
          <div className="relative isolate z-0 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-sm rounded-xl overflow-hidden h-[380px] md:flex-1 md:min-h-[400px] transition-colors">
            {hasLocation ? (
              <MapContainer center={[latNum, lngNum]} zoom={14} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[latNum, lngNum]} icon={defaultMarkerIcon}>
                  <Popup>{branch.branchName}</Popup>
                </Marker>
              </MapContainer>
            ) : (
              <div className="flex items-center justify-center h-full bg-gray-50 dark:bg-slate-900 text-gray-400 dark:text-slate-500 p-6 text-center text-sm">
                No coordinates provided for this branch to display on the map.
              </div>
            )}
          </div>
          {hasLocation && (
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${latNum},${lngNum}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium text-gray-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
            >
              Open Pin in Google Maps <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

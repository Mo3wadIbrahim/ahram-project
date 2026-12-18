import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { addBranch, updateBranch } from '../../redux/slices/branchesSlice';
import { ArrowLeft, Save } from 'lucide-react';
import { IS_READ_ONLY } from '../../config';

function fromStoredField(val) {
  return val === 'missing' || val == null ? '' : val;
}

function getInitialBranchState(existingBranch) {
  if (!existingBranch) {
    return {
      branchName: '',
      address: '',
      area: '',
      minimumOrder: '',
      workTime: '',
      deliveryFees: '',
      comments: '',
      lat: '',
      lng: '',
      areaManager: { name: '', number: '' },
      regionalManager: { name: '', number: '' }
    };
  }
  const areaArr = Array.isArray(existingBranch.area)
    ? existingBranch.area.filter(a => a && a !== 'missing')
    : [];

  return {
    branchName: fromStoredField(existingBranch.branchName),
    address: fromStoredField(existingBranch.address),
    area: areaArr.join(', '),
    minimumOrder: fromStoredField(existingBranch.minimumOrder),
    workTime: fromStoredField(existingBranch.workTime),
    deliveryFees: fromStoredField(existingBranch.deliveryFees),
    comments: fromStoredField(existingBranch.comments),
    lat: fromStoredField(existingBranch.lat),
    lng: fromStoredField(existingBranch.lng),
    areaManager: {
      name: fromStoredField(existingBranch.areaManager?.name),
      number: fromStoredField(existingBranch.areaManager?.number)
    },
    regionalManager: {
      name: fromStoredField(existingBranch.regionalManager?.name),
      number: fromStoredField(existingBranch.regionalManager?.number)
    }
  };
}

const inputClasses =
  'mt-1 block w-full border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 placeholder-gray-400 dark:placeholder-slate-500 rounded-lg shadow-sm py-2 px-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm transition-colors';

function BranchFormContent({ id }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isEdit = Boolean(id);

  const existingBranch = useSelector(state =>
    isEdit ? state.branches.data.find(b => b.id === id) : null
  );

  const [formData, setFormData] = useState(() => getInitialBranchState(existingBranch));

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
      return;
    }

    setFormData(prev => ({
      ...prev,
      [name]: name === 'minimumOrder' || name === 'deliveryFees' || name === 'lat' || name === 'lng'
        ? (value === '' ? '' : Number(value))
        : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (IS_READ_ONLY) return;
    const parsedAreas = String(formData.area)
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    const payload = {
      branchName: String(formData.branchName).trim() || 'missing',
      address: String(formData.address).trim() || 'missing',
      area: parsedAreas.length > 0 ? parsedAreas : ['missing'],
      minimumOrder: formData.minimumOrder === '' ? 'missing' : formData.minimumOrder,
      workTime: String(formData.workTime).trim() || 'missing',
      deliveryFees: formData.deliveryFees === '' ? 'missing' : formData.deliveryFees,
      comments: String(formData.comments).trim() || 'missing',
      lat: formData.lat === '' ? 'missing' : formData.lat,
      lng: formData.lng === '' ? 'missing' : formData.lng,
      areaManager: {
        name: String(formData.areaManager.name).trim() || 'missing',
        number: String(formData.areaManager.number).trim() || 'missing'
      },
      regionalManager: {
        name: String(formData.regionalManager.name).trim() || 'missing',
        number: String(formData.regionalManager.number).trim() || 'missing'
      }
    };

    if (isEdit) {
      dispatch(updateBranch({ ...payload, id }));
    } else {
      dispatch(addBranch({ ...payload, id: Date.now().toString() }));
    }
    navigate('/stores');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/stores" className="text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-200 transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {isEdit ? 'Edit Branch' : 'Create New Branch'}
          </h1>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-sm rounded-xl p-6 transition-colors">
        <form onSubmit={handleSubmit} className="space-y-6">
          <fieldset disabled={IS_READ_ONLY} className="space-y-6 disabled:opacity-75">
          <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
            <div>
              <label htmlFor="branchName" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Branch Name</label>
              <input id="branchName" type="text" name="branchName" required placeholder="missing" value={formData.branchName} onChange={handleChange} className={inputClasses} />
            </div>

            <div>
              <label htmlFor="workTime" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Work Time</label>
              <input id="workTime" type="text" name="workTime" placeholder="e.g. 10:00 AM - 2:00 AM (or leave empty if missing)" value={formData.workTime} onChange={handleChange} className={inputClasses} />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="address" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Address</label>
              <input id="address" type="text" name="address" placeholder="missing" value={formData.address} onChange={handleChange} className={inputClasses} />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="area" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Area (Comma separated)</label>
              <input id="area" type="text" name="area" placeholder="e.g. Cairo, Alexandria (or leave empty if missing)" value={formData.area} onChange={handleChange} className={inputClasses} />
            </div>

            <div>
              <label htmlFor="minimumOrder" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Minimum Order (EGP)</label>
              <input id="minimumOrder" type="number" step="0.01" min="0" name="minimumOrder" placeholder="missing" value={formData.minimumOrder} onChange={handleChange} className={inputClasses} />
            </div>

            <div>
              <label htmlFor="deliveryFees" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Delivery Fees (EGP)</label>
              <input id="deliveryFees" type="number" step="0.01" min="0" name="deliveryFees" placeholder="missing" value={formData.deliveryFees} onChange={handleChange} className={inputClasses} />
            </div>

            <div>
              <label htmlFor="areaManagerName" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Area Manager Name</label>
              <input id="areaManagerName" type="text" name="areaManager.name" placeholder="missing" value={formData.areaManager.name} onChange={handleChange} className={inputClasses} />
            </div>

            <div>
              <label htmlFor="areaManagerNumber" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Area Manager Number</label>
              <input id="areaManagerNumber" type="tel" name="areaManager.number" placeholder="missing" value={formData.areaManager.number} onChange={handleChange} className={inputClasses} />
            </div>

            <div>
              <label htmlFor="regionalManagerName" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Regional Manager Name</label>
              <input id="regionalManagerName" type="text" name="regionalManager.name" placeholder="missing" value={formData.regionalManager.name} onChange={handleChange} className={inputClasses} />
            </div>

            <div>
              <label htmlFor="regionalManagerNumber" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Regional Manager Number</label>
              <input id="regionalManagerNumber" type="tel" name="regionalManager.number" placeholder="missing" value={formData.regionalManager.number} onChange={handleChange} className={inputClasses} />
            </div>

            <div>
              <label htmlFor="lat" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Latitude (for Map)</label>
              <input id="lat" type="number" step="any" name="lat" placeholder="missing" value={formData.lat} onChange={handleChange} className={inputClasses} />
            </div>

            <div>
              <label htmlFor="lng" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Longitude (for Map)</label>
              <input id="lng" type="number" step="any" name="lng" placeholder="missing" value={formData.lng} onChange={handleChange} className={inputClasses} />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="branchComments" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Comments</label>
              <textarea id="branchComments" name="comments" rows={3} placeholder="missing" value={formData.comments} onChange={handleChange} className={inputClasses} />
            </div>
          </div>
          </fieldset>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-slate-800">
            <Link
              to="/stores"
              className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg shadow-sm text-sm font-medium text-gray-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={IS_READ_ONLY}
              title={IS_READ_ONLY ? 'Disabled in read-only mode' : undefined}
              className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-emerald-600"
            >
              <Save className="w-4 h-4 mr-2" /> Save Branch
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function BranchForm() {
  const { id } = useParams();
  return <BranchFormContent key={id || 'new'} id={id} />;
}

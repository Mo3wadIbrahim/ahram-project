import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { addBranch, updateBranch } from '../../redux/slices/branchesSlice';
import { ArrowLeft, Save } from 'lucide-react';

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
          <Link to="/stores" className="text-gray-500 hover:text-gray-700">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEdit ? 'Edit Branch' : 'Create New Branch'}
          </h1>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700">Branch Name</label>
              <input type="text" name="branchName" required placeholder="missing" value={formData.branchName} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Work Time</label>
              <input type="text" name="workTime" placeholder="e.g. 10:00 AM - 2:00 AM (or leave empty if missing)" value={formData.workTime} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm" />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Address</label>
              <input type="text" name="address" placeholder="missing" value={formData.address} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm" />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Area (Comma separated)</label>
              <input type="text" name="area" placeholder="e.g. Cairo, Alexandria (or leave empty if missing)" value={formData.area} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Minimum Order ($)</label>
              <input type="number" step="0.01" min="0" name="minimumOrder" placeholder="missing" value={formData.minimumOrder} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Delivery Fees ($)</label>
              <input type="number" step="0.01" min="0" name="deliveryFees" placeholder="missing" value={formData.deliveryFees} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Area Manager Name</label>
              <input type="text" name="areaManager.name" placeholder="missing" value={formData.areaManager.name} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Area Manager Number</label>
              <input type="tel" name="areaManager.number" placeholder="missing" value={formData.areaManager.number} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Regional Manager Name</label>
              <input type="text" name="regionalManager.name" placeholder="missing" value={formData.regionalManager.name} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Regional Manager Number</label>
              <input type="tel" name="regionalManager.number" placeholder="missing" value={formData.regionalManager.number} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Latitude (for Map)</label>
              <input type="number" step="any" name="lat" placeholder="missing" value={formData.lat} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Longitude (for Map)</label>
              <input type="number" step="any" name="lng" placeholder="missing" value={formData.lng} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm" />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Comments</label>
              <textarea name="comments" rows={3} placeholder="missing" value={formData.comments} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"></textarea>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <Link to="/stores" className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
              Cancel
            </Link>
            <button type="submit" className="inline-flex justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700">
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

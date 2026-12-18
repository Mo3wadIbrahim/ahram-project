import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { addItem, updateItem } from '../../redux/slices/itemsSlice';
import { ArrowLeft, Save } from 'lucide-react';
import { IS_READ_ONLY } from '../../config';

function fromStoredField(val) {
  return val === 'missing' || val == null ? '' : val;
}

function getInitialItemState(existingItem) {
  if (!existingItem) {
    return {
      itemCode: '',
      itemName: '',
      itemPrice: '',
      alcoholPercentage: '',
      units: '',
      comments: ''
    };
  }
  return {
    itemCode: fromStoredField(existingItem.itemCode),
    itemName: fromStoredField(existingItem.itemName),
    itemPrice: fromStoredField(existingItem.itemPrice),
    alcoholPercentage: fromStoredField(existingItem.alcoholPercentage),
    units: fromStoredField(existingItem.units),
    comments: fromStoredField(existingItem.comments)
  };
}

const inputClasses =
  'mt-1 block w-full border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 placeholder-gray-400 dark:placeholder-slate-500 rounded-lg shadow-sm py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors';

function ItemFormContent({ id }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isEdit = Boolean(id);

  const existingItem = useSelector(state =>
    isEdit ? state.items.data.find(item => item.id === id) : null
  );

  const [formData, setFormData] = useState(() => getInitialItemState(existingItem));

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'itemPrice' || name === 'alcoholPercentage' || name === 'units'
        ? (value === '' ? '' : Number(value))
        : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (IS_READ_ONLY) return;
    const payload = {
      itemCode: String(formData.itemCode).trim() || 'missing',
      itemName: String(formData.itemName).trim() || 'missing',
      itemPrice: formData.itemPrice === '' ? 'missing' : formData.itemPrice,
      alcoholPercentage: formData.alcoholPercentage === '' ? 'missing' : formData.alcoholPercentage,
      units: formData.units === '' ? 'missing' : formData.units,
      comments: String(formData.comments).trim() || 'missing'
    };

    if (isEdit) {
      dispatch(updateItem({ ...payload, id }));
    } else {
      dispatch(addItem({ ...payload, id: Date.now().toString() }));
    }
    navigate('/items');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/items" className="text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-200 transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {isEdit ? 'Edit Item' : 'Create New Item'}
          </h1>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-sm rounded-xl p-6 transition-colors">
        <form onSubmit={handleSubmit} className="space-y-6">
          <fieldset disabled={IS_READ_ONLY} className="space-y-6 disabled:opacity-75">
          <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
            <div>
              <label htmlFor="itemCode" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Item Code</label>
              <input id="itemCode" type="text" name="itemCode" required placeholder="missing" value={formData.itemCode} onChange={handleChange} className={inputClasses} />
            </div>

            <div>
              <label htmlFor="itemName" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Item Name</label>
              <input id="itemName" type="text" name="itemName" required placeholder="missing" value={formData.itemName} onChange={handleChange} className={inputClasses} />
            </div>

            <div className="sm:col-span-2 grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-3">
              <div>
                <label htmlFor="itemPrice" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Price (EGP)</label>
                <input id="itemPrice" type="number" step="0.01" min="0" name="itemPrice" placeholder="missing" value={formData.itemPrice} onChange={handleChange} className={inputClasses} />
              </div>

              <div>
                <label htmlFor="units" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Units</label>
                <input id="units" type="number" step="1" min="0" name="units" placeholder="missing" value={formData.units} onChange={handleChange} className={inputClasses} />
              </div>

              <div>
                <label htmlFor="alcoholPercentage" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Alcohol %</label>
                <input id="alcoholPercentage" type="number" step="0.1" min="0" max="100" name="alcoholPercentage" placeholder="missing" value={formData.alcoholPercentage} onChange={handleChange} className={inputClasses} />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="comments" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Comments</label>
              <textarea id="comments" name="comments" rows={3} placeholder="missing" value={formData.comments} onChange={handleChange} className={inputClasses} />
            </div>
          </div>
          </fieldset>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-slate-800">
            <Link
              to="/items"
              className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg shadow-sm text-sm font-medium text-gray-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={IS_READ_ONLY}
              title={IS_READ_ONLY ? 'Disabled in read-only mode' : undefined}
              className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-blue-600"
            >
              <Save className="w-4 h-4 mr-2" /> Save Item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function ItemForm() {
  const { id } = useParams();
  return <ItemFormContent key={id || 'new'} id={id} />;
}

import { Store, ExternalLink } from 'lucide-react';

const MAP_EMBED_URL =
  'https://www.google.com/maps/d/embed?mid=1u_AC046GB5TOMfcqu1vcM7lfwDLmNEQ&ll=30.048532500000004%2C31.249523399999983&z=11';
const MAP_VIEW_URL =
  'https://www.google.com/maps/d/viewer?mid=1u_AC046GB5TOMfcqu1vcM7lfwDLmNEQ';

export default function MapPage() {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Store className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Drinkies Egypt Branch Locations</h1>
        </div>
        <a
          href={MAP_VIEW_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-medium text-gray-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors self-start sm:self-auto"
        >
          Open Full Map <ExternalLink className="w-4 h-4" />
        </a>
      </div>
      <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-3 sm:p-4 rounded-xl shadow-sm h-[620px] w-full transition-colors">
        <iframe
          src={MAP_EMBED_URL}
          width="100%"
          height="100%"
          className="rounded-lg"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Drinkies Egypt Branch Locations Map"
        />
      </div>
    </div>
  );
}

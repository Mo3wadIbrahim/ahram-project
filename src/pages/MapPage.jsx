import { Store } from 'lucide-react';

export default function MapPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Store className="w-6 h-6 text-emerald-600" />
        <h1 className="text-2xl font-bold text-gray-900">Branch Locations</h1>
      </div>
      <div className="bg-white p-4 rounded-lg shadow h-[600px] w-full">
        <iframe 
          src="https://www.google.com/maps/d/embed?mid=1u_AC046GB5TOMfcqu1vcM7lfwDLmNEQ&ll=30.048532500000004%2C31.249523399999983&z=22"
          width="100%" 
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          title="Branch Locations Map"
        ></iframe>
      </div>
    </div>
  );
}

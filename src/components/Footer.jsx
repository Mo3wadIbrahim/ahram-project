export default function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800 mt-auto transition-colors">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex justify-center md:order-2 space-x-6">
            <p className="text-sm text-gray-500 dark:text-slate-400">
              Email: ramisameeh10@gmail.com | Phone: 01272514552
            </p>
          </div>
          <div className="mt-4 md:mt-0 md:order-1">
            <p className="text-center text-sm text-gray-500 dark:text-slate-400 font-semibold">
              Drinkies Egypt &middot; TM 2026 &copy;Ramy Samih - All Rights Reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

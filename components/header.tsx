export default function Header() {
  return (
    <header className="border-b border-neutral-200 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 md:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">HS</span>
          </div>
          <h1 className="text-2xl font-bold text-neutral-900">Horse Stop Configurator</h1>
        </div>
        <div className="text-sm text-neutral-600">
          Configure your equestrian facilities
        </div>
      </div>
    </header>
  )
}

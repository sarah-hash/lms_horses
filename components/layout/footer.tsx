export default function Footer() {
  return (
    <footer className="bg-white border-t border-neutral-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-semibold text-neutral-900 mb-3">À propos</h3>
            <p className="text-sm text-neutral-600">Configurateur de projets équestres professionnel</p>
          </div>
          <div>
            <h3 className="font-semibold text-neutral-900 mb-3">Contact</h3>
            <p className="text-sm text-neutral-600">info@horsestop.com</p>
          </div>
          <div>
            <h3 className="font-semibold text-neutral-900 mb-3">Support</h3>
            <p className="text-sm text-neutral-600">support@horsestop.com</p>
          </div>
        </div>
        <div className="border-t border-neutral-200 mt-8 pt-8 text-center text-sm text-neutral-600">
          <p>&copy; 2025 Horse Stop. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}

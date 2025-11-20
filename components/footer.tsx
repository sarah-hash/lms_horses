export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-neutral-600">
          <div>
            <h3 className="font-semibold text-neutral-900 mb-2">About</h3>
            <p>Professional horse shelter and equipment configuration tool.</p>
          </div>
          <div>
            <h3 className="font-semibold text-neutral-900 mb-2">Support</h3>
            <p>Contact our team for assistance with your configuration.</p>
          </div>
          <div>
            <h3 className="font-semibold text-neutral-900 mb-2">Legal</h3>
            <p>Terms of service and privacy policy available upon request.</p>
          </div>
        </div>
        <div className="border-t border-neutral-200 mt-8 pt-8 text-center text-neutral-500 text-xs">
          <p>&copy; 2025 Horse Stop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

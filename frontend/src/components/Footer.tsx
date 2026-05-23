export default function Footer() {
  return (
    <footer className="bg-slate-50 text-gray-600 py-12 mt-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          
          {/* Brand */}
          <div className="md:w-1/4">
            <div className="flex-shrink-0 flex items-center gap-2 mb-4">
              <svg className="w-8 h-8 text-orange-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16zm1-13h-2v4H7v2h4v4h2v-4h4V9h-4V7z"/></svg>
              <div className="font-extrabold text-xl tracking-tighter text-blue-900 leading-none">
                TODO PARA<br/><span className="text-orange-500">SOLDAR</span>
              </div>
            </div>
          </div>

          {/* Links columns */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 w-full md:w-auto flex-1">
            <div>
              <ul className="space-y-3 text-sm font-medium">
                <li><a href="#" className="hover:text-blue-900">Sobre Nosotros</a></li>
                <li><a href="#" className="hover:text-blue-900">Ayuda</a></li>
                <li><a href="#" className="hover:text-blue-900">Mi Cuenta</a></li>
                <li><a href="#" className="hover:text-blue-900">Contacto</a></li>
              </ul>
            </div>
            <div>
              <ul className="space-y-3 text-sm font-medium">
                <li><a href="#" className="hover:text-blue-900">Mi Cuenta</a></li>
                <li><a href="#" className="hover:text-blue-900">Pagado</a></li>
                <li><a href="#" className="hover:text-blue-900">Paseno</a></li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1 flex items-end justify-end space-x-2 h-full pb-3">
              {/* Fake payment icons */}
              <div className="h-6 w-10 bg-gray-400 rounded"></div>
              <div className="h-6 w-10 bg-gray-400 rounded"></div>
              <div className="h-6 w-10 bg-gray-400 rounded"></div>
              <div className="h-6 w-6 bg-gray-400 rounded-full"></div>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}

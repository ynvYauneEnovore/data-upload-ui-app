function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 py-6">
          <div className="order-2 md:order-1 text-sm text-neutral-900">
            © {year} YovanEnovore. Todos los derechos reservados.
          </div>

          <div className="order-3 text-xs text-neutral-500">v1.0.0</div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

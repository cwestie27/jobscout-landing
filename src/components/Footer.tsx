export default function Footer() {
  return (
    <footer className="bg-gray-900 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          <div>
            <p className="text-lg font-bold text-white">JobScout</p>
            <p className="mt-1 text-sm text-gray-400">
              Part of the{" "}
              <a
                href="https://haveaidoit.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-primary hover:underline"
              >
                Have AI Do It
              </a>{" "}
              family
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#signup" className="hover:text-white transition-colors">
              Pricing
            </a>
            <a
              href="https://blog.haveaidoit.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Blog
            </a>
            <a href="mailto:contact@haveaidoit.com" className="hover:text-white transition-colors">
              Contact
            </a>
          </nav>

          <div className="flex gap-4 text-sm text-gray-400">
            <a
              href="https://haveaidoit.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              haveaidoit.com
            </a>
            <a
              href="https://arborvalue.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              arborvalue.com
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
          &copy; 2026 JobScout. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

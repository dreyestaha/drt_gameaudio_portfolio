

export default function Footer() {

  const currentYear = new Date().getFullYear();
    return(
        <footer className="bg-black border-t border-gray-800 py-8">
          <div className="max-w-7xl mx-auto px-4 text-center text-gray-400">
            <p>© {currentYear} DRT. All rights reserved.</p>
          </div>
        </footer>
    )
}
export default function Footer() {
  return (
    <footer className="w-full border-t bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-gray-600 flex items-center justify-between">
        <p>© {new Date().getFullYear()} EduVerse</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-gray-800">Privacy</a>
          <a href="#" className="hover:text-gray-800">Terms</a>
          <a href="#" className="hover:text-gray-800">Help</a>
        </div>
      </div>
    </footer>
  );
}



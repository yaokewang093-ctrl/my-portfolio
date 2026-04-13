export default function Footer() {
  return (
    <footer className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-white flex items-center justify-center font-black text-2xl">
            O
          </div>
          <span className="text-2xl font-black font-display">姚可望</span>
        </div>

        <div className="flex gap-8 font-bold text-gray-400">
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-white transition-colors">Dribbble</a>
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
        </div>

        <div className="text-gray-500 text-sm">
          © 2024 姚可望. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

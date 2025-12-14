export default function Footer() {
  return (
    <footer className="w-full mt-4 rounded-3xl shadow-xl backdrop-blur-xl border border-white/20 bg-gradient-to-br from-[#ffffff]/70 to-[#fafafa]/40 text-sm text-gray-700 py-4 text-center">
      © {new Date().getFullYear()} Admin Panel — All Rights Reserved.
    </footer>
  );
}

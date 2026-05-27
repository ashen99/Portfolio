export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 py-8 px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-sm text-slate-400">
          © {new Date().getFullYear()} Ashen Perera. All rights reserved.
        </p>
        <p className="text-sm text-slate-400">
          Built with Next.js · Deployed on Vercel
        </p>
      </div>
    </footer>
  );
}

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-white/5 py-8 text-center">
      <a
        href="https://jmmsaudits.netlify.app"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mb-3 opacity-70 hover:opacity-100 transition-opacity"
      >
        <img
          src="/logo.png"
          alt="JM Multiservices"
          className="h-16 w-auto object-contain mx-auto"
        />
      </a>
      <p className="text-xs text-slate-600">Specialized AI &amp; Automation Audits</p>
    </footer>
  );
}
export default function Header() {
  return (
    <header className="px-6 pt-16 pb-12 text-center">
      <h1 className="from-accent via-space-200 mb-4 bg-gradient-to-r to-white bg-clip-text text-5xl font-bold tracking-tight text-transparent md:text-6xl">
        WASMApps Gallery
      </h1>
      <p className="text-text-secondary mx-auto max-w-2xl text-lg md:text-xl">
        A collection of client-side, WebAssembly-powered developer tools.
        <br />
        <span className="text-text-muted text-sm">
          Built for privacy — your data never leaves your browser.
        </span>
      </p>
    </header>
  );
}

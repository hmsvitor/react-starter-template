export default function Footer() {
  return (
    <footer className="fixed bottom-0 inset-x-0 z-50 border-t border-neutral-200 dark:border-neutral-800 bg-white/90 dark:bg-neutral-900/85 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-neutral-900/60 shadow-sm">
      <div className="px-4 py-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] text-sm text-neutral-600 dark:text-neutral-300 flex items-center justify-center">
        <span>Footer content goes here</span>
      </div>
    </footer>
  );
}

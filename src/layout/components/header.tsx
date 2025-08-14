import { useTheme } from "../../theme/theme-context";

export default function Header() {
  const { isDark, toggle } = useTheme();
  return (
    <header className="fixed top-0 inset-x-0 z-50 h-14 border-b border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-neutral-900/60">
      <div className="mx-auto h-full px-7 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded bg-neutral-900 dark:bg-white" />
          <span className="font-semibold text-neutral-900 dark:text-neutral-100">
            My App
          </span>
        </div>
        <button
          aria-label="Toggle theme"
          onClick={toggle}
          className="inline-flex items-center justify-center rounded-md border border-neutral-300 dark:border-neutral-700 p-2 text-neutral-700 hover:bg-neutral-50 dark:text-neutral-200 dark:hover:bg-neutral-800 cursor-pointer"
        >
          {isDark ? (
            // Sun icon
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5"
            >
              <path d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm0 4a1 1 0 0 0 1-1v-1a1 1 0 1 0-2 0v1a1 1 0 0 0 1 1Zm0-20a1 1 0 0 0-1 1v1a1 1 0 1 0 2 0V3a1 1 0 0 0-1-1ZM3 11H2a1 1 0 1 0 0 2h1a1 1 0 1 0 0-2Zm19 0h-1a1 1 0 1 0 0 2h1a1 1 0 1 0 0-2ZM4.222 5.636a1 1 0 0 0 1.415-1.414l-.707-.707a1 1 0 1 0-1.414 1.414l.706.707Zm14.142 12.728a1 1 0 0 0-1.415 1.414l.707.707a1 1 0 1 0 1.414-1.414l-.706-.707ZM5.636 19.778l-.707.707a1 1 0 0 0 1.414 1.414l.707-.707a1 1 0 1 0-1.414-1.414Zm12.728-14.142.707-.707A1 1 0 1 0 17.657 3l-.707.707a1 1 0 1 0 1.414 1.414Z" />
            </svg>
          ) : (
            // Moon icon
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5"
            >
              <path d="M21.64 13.64a1 1 0 0 0-1.05-.24 8 8 0 1 1-10.99-10.3 1 1 0 0 0-.29-1.93A10 10 0 1 0 22 14.68a1 1 0 0 0-.36-1.04Z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}

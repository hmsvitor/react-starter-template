import { NavLink } from "react-router";

const baseItem =
  "block rounded-md px-3 py-2 text-sm font-medium transition-colors";
const inactive =
  "text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800";
const active =
  "text-white bg-neutral-900 dark:bg-neutral-100 dark:text-neutral-900 hover:bg-neutral-800 dark:hover:bg-neutral-200";

export default function SideMenu() {
  return (
    <nav aria-label="Main" className="p-4 space-y-1">
      <NavLink
        to="/home"
        className={({ isActive }) =>
          `${baseItem} ${isActive ? active : inactive}`
        }
        end
      >
        Home
      </NavLink>
      <NavLink
        to="/page"
        className={({ isActive }) =>
          `${baseItem} ${isActive ? active : inactive}`
        }
      >
        Page
      </NavLink>
    </nav>
  );
}

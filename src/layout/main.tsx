import { Outlet } from "react-router";

import Footer from "./components/footer";
import Header from "./components/header";
import SideMenu from "./components/side-menu";

export function Main() {
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900">
      <Header />
      <div className="flex min-h-screen pt-14">
        <aside className="w-56 border-r border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40">
          <SideMenu />
        </aside>
        <main className="flex-1 overflow-y-auto pb-20">
          <Outlet />
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default Main;

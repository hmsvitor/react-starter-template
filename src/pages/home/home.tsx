import { useTranslation } from "react-i18next";

export function HomePage() {
  const { t } = useTranslation();
  return (
    <section className="p-6 bg-inherit">
      <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100">
        {t("home")}
      </h1>
      <p className="text-neutral-600 dark:text-neutral-300 mt-2">
        {t("welcome")}
      </p>
    </section>
  );
}

export default HomePage;

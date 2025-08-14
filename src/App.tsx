import { useTranslation } from "react-i18next";

function App() {
  const { t } = useTranslation("common");
  return (
    <>
      <h1 className="text-3xl font-bold text-black">{t("welcome")}</h1>
    </>
  );
}

export default App;

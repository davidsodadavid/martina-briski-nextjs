import SiteThemeForm from "@/components/SiteThemeForm";
import { getSiteTheme } from "@/lib/siteThemeServer";

export default async function AdminColorsPage() {
  const saved = await getSiteTheme();
  return (
    <>
      <h1 className="mb-6 text-xl font-semibold text-white">Colors</h1>
      <SiteThemeForm saved={saved} />
    </>
  );
}

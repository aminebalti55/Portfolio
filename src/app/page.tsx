import { Home } from "@/components/home/Home";
import { JsonLd } from "@/components/seo/JsonLd";

export default function Page() {
  return (
    <>
      <JsonLd />
      <Home />
    </>
  );
}

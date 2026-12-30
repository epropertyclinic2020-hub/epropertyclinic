import { headers } from "next/headers";
import { Suspense } from "react";
import BrokerHomePage from "@/components/BrokerHomePage";
import RecommendedPropertyVideos from "@/components/RecommendedPropertyVideos";
import RentalPortalHome from "@/components/RentalPortalHome";
import { isRentalSubdomainHost } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const hdrs = await headers();
  const host = hdrs.get("host");

  if (isRentalSubdomainHost(host)) {
    return <RentalPortalHome />;
  }

  return (
    <BrokerHomePage recommendedVideos={
      <Suspense fallback={null}>
        <RecommendedPropertyVideos />
      </Suspense>
    } />
  );
}

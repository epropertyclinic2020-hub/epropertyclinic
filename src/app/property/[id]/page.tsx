import { Suspense } from "react";
import { cookies, headers } from "next/headers";
import RelatedPropertyVideos from "@/components/RelatedPropertyVideos";
import { canAudienceAccessProperty, isPropertyPubliclyVisible, propertyForAudience } from "@/lib/property-privacy";
import { requestAudience } from "@/lib/request-identity";
import PropertyDetailPage from "./PropertyDetailPage";
import { readProperty } from "./readProperty";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [property, requestHeaders, requestCookies] = await Promise.all([
    readProperty(id).catch(() => null),
    headers(),
    cookies(),
  ]);
  const audience = requestAudience({ headers: requestHeaders, cookies: requestCookies });
  const visible = property && canAudienceAccessProperty(property, audience)
    ? propertyForAudience(property, audience)
    : null;

  return (
    <PropertyDetailPage
      key={id}
      id={id}
      property={visible}
      relatedVideos={visible && isPropertyPubliclyVisible(visible) && (
        <Suspense fallback={null}>
          <RelatedPropertyVideos
            category={visible.propertyType}
            locality={visible.locality}
            city={visible.city}
            purpose="rent"
          />
        </Suspense>
      )}
    />
  );
}

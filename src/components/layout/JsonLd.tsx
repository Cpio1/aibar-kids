import { site } from "@/config/site";

/** Структурированные данные — только подтверждённая информация. */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Preschool",
    name: site.name.kz,
    alternateName: site.name.ru,
    telephone: "+77078857204",
    address: { "@type": "PostalAddress", streetAddress: site.address, addressCountry: "KZ" },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "18:00",
      },
    ],
    sameAs: [site.instagram],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

import Script from "next/script";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export function Analytics() {
  if (!GA_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_ID}');
        `}
      </Script>
    </>
  );
}

/** Fire begin_checkout when user clicks a Wix ticket CTA */
export function trackWixCheckoutClick(label: string) {
  if (typeof window !== "undefined" && "gtag" in window) {
    // @ts-expect-error gtag injected by Analytics script
    window.gtag("event", "begin_checkout", { event_label: label });
  }
}

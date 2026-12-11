"use client";

import { useEffect } from "react";
import Script from "next/script";
import { GADS_ID, rememberGclid } from "@/lib/ads";

/** Google tag for paid landing pages. Renders nothing until NEXT_PUBLIC_GADS_ID is set. */
export default function AdsTag() {
  useEffect(() => rememberGclid(), []);
  if (!GADS_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GADS_ID}`} strategy="afterInteractive" />
      <Script id="gads-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GADS_ID}',{allow_enhanced_conversions:true});`}
      </Script>
    </>
  );
}

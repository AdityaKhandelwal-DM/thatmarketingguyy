"use client";

import { useEffect } from "react";
import { rememberGclid } from "@/lib/ads";

/** Remembers the Google click ID on paid landing pages. Tags themselves load through GTM. */
export default function AdsTag() {
  useEffect(() => rememberGclid(), []);
  return null;
}

import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { siteUrl } from "../data";

interface SeoProps {
  title: string;
  description: string;
}

/** Keeps title, description, Open Graph and canonical tags in sync per route. */
export default function Seo({ title, description }: SeoProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = title;

    const upsertMeta = (
      attribute: "name" | "property",
      key: string,
      value: string,
    ) => {
      let element = document.head.querySelector<HTMLMetaElement>(
        `meta[${attribute}="${key}"]`,
      );
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.setAttribute("content", value);
    };

    const canonicalUrl = `${siteUrl}${pathname === "/" ? "/" : pathname}`;

    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:image", `${siteUrl}/og-preview.svg`);
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", `${siteUrl}/og-preview.svg`);

    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [title, description, pathname]);

  return null;
}

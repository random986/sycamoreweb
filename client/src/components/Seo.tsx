import { useEffect } from "react";

type SeoProps = {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: "website" | "article";
  path?: string;
};

function setMeta(nameOrProp: string, content: string, isProperty = false) {
  const selector = isProperty ? `meta[property="${nameOrProp}"]` : `meta[name="${nameOrProp}"]`;
  let tag = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement("meta");
    if (isProperty) tag.setAttribute("property", nameOrProp);
    else tag.setAttribute("name", nameOrProp);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

export default function Seo(props: SeoProps) {
  const {
    title,
    description,
    ogTitle = title,
    ogDescription = description,
    ogType = "website",
    path,
  } = props;

  useEffect(() => {
    document.title = title;

    setMeta("description", description);
    setMeta("og:title", ogTitle, true);
    setMeta("og:description", ogDescription, true);
    setMeta("og:type", ogType, true);

    const canonicalUrl = (() => {
      try {
        const base = window.location.origin;
        const p = path ?? window.location.pathname;
        return new URL(p, base).toString();
      } catch {
        return undefined;
      }
    })();

    if (canonicalUrl) {
      let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "canonical");
        document.head.appendChild(link);
      }
      link.setAttribute("href", canonicalUrl);
      setMeta("og:url", canonicalUrl, true);
    }
  }, [title, description, ogTitle, ogDescription, ogType, path]);

  return null;
}

import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";

function Seo() {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();

  useEffect(() => {
    const language = i18n.resolvedLanguage === "uk" ? "uk" : "de";

    const isImpressum = pathname === "/impressum";
    const isPrivacy = pathname === "/datenschutz";
    const isMarketing = pathname === "/marketing";
    const isLegal = isImpressum || isPrivacy;

    const title = isImpressum
      ? t("seo.impressumTitle")
      : isPrivacy
        ? t("seo.privacyTitle")
        : isMarketing
          ? t("seo.marketingTitle")
          : t("seo.title");

    const description = isImpressum
      ? t("seo.impressumDescription")
      : isPrivacy
        ? t("seo.privacyDescription")
        : isMarketing
          ? t("seo.marketingDescription")
          : t("seo.description");

    document.documentElement.lang = language;
    document.title = title;

    const setMeta = (
      attribute: "name" | "property",
      key: string,
      content: string,
    ) => {
      let element = document.head.querySelector<HTMLMetaElement>(
        `meta[${attribute}="${key}"]`,
      );

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }

      element.content = content;
    };

    setMeta("name", "description", description);
    setMeta("name", "robots", isLegal ? "noindex, nofollow" : "index, follow");

    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", "SimpleFlow");
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:locale", language === "de" ? "de_DE" : "uk_UA");

    setMeta("name", "twitter:card", "summary");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
  }, [pathname, i18n.resolvedLanguage, t]);

  return null;
}

export default Seo;

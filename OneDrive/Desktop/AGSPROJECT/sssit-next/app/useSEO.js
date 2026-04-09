import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { seoMap } from "./seoMap";

export default function useSEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = seoMap[pathname];

    if (!seo) return;

    document.title = seo.title;

    let desc = document.querySelector("meta[name='description']");
    if (!desc) {
      desc = document.createElement("meta");
      desc.name = "description";
      document.head.appendChild(desc);
    }
    desc.setAttribute("content", seo.description);

    let key = document.querySelector("meta[name='keywords']");
    if (!key) {
      key = document.createElement("meta");
      key.name = "keywords";
      document.head.appendChild(key);
    }
    key.setAttribute("content", seo.keywords);
  }, [pathname]);
}
// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.philwakelingmusic.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.philwakelingmusic.com/","title_tag":"Phil Wakeling music & soulful melodies | Phil Wakeling","meta_description":"Experience soulful melodies from Australian musician and songwriter Phil Wakeling. Listen to music from his Eye to Eye music album and explore original tracks."},{"page_url":"https://www.philwakelingmusic.com/about","title_tag":"Award-winning composer & original tracks | Phil Wakeling","meta_description":"Discover award-winning composer and Australian musician Phil Wakeling. Explore his original tracks, soulful melodies, jazz rhythms and unique creative vision."},{"page_url":"https://www.philwakelingmusic.com/music","title_tag":"Soulful melodies & jazz rhythms | Phil Wakeling music","meta_description":"Listen to music by songwriter Phil Wakeling. Enjoy soulful melodies, jazz rhythms and original tracks from his latest music album. Stream and buy now."},{"page_url":"https://www.philwakelingmusic.com/gallery","title_tag":"Phil Wakeling music live | Australian musician gallery","meta_description":"View live performance photos of Australian musician and songwriter Phil Wakeling. Explore soulful melodies on stage and discover opportunities for music collaboration."},{"page_url":"https://www.philwakelingmusic.com/tour","title_tag":"Tour dates & music bookings | Phil Wakeling music","meta_description":"See upcoming gigs from Australian musician and award-winning composer Phil Wakeling. Book live shows, enjoy soulful melodies and explore music collaboration options."}],"keywords":["Phil Wakeling music","soulful melodies","original tracks","Australian musician","jazz rhythms","music album","songwriter Phil Wakeling","listen to music","music collaboration","award-winning composer"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  "@id": "https://www.philwakelingmusic.com/#musicgroup",
  "name": "Phil Wakeling Music",
  "url": "https://www.philwakelingmusic.com/",
  "image": [
    "https://static.wixstatic.com/media/8919ac_c7e9c596c53440a0b443599c32c2500a~mv2.png/v1/fill/w_180,h_153,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Phil%20with%20PWM.png",
    "https://static.wixstatic.com/media/8919ac_df263ab84831420d9e576507e87cb8c5~mv2.png/v1/fill/w_799,h_168,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Phil%20Wakeling%20Music.png"
  ],
  "description": "Artist, musician and songwriter Phil Wakeling. Experience the soulful melodies of his latest album 'Eye to Eye', featuring tracks like HIGH AND DRY, NO REASON WHY and the hauntingly beautiful title track EYE TO EYE.",
  "genre": [
    "Soul",
    "Jazz",
    "Ballads"
  ],
  "founder": {
    "@type": "Person",
    "name": "Phil Wakeling",
    "description": "Award-winning composer, singer, producer and multi-instrumentalist."
  },
  "member": {
    "@type": "Person",
    "name": "Phil Wakeling"
  },
  "sameAs": [],
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "Eye to Eye Album",
      "description": "Phil Wakeling's album 'Eye to Eye' featuring eleven original tracks from soulful ballads to jazzy rhythms.",
      "url": "https://www.philwakelingmusic.com/music"
    }
  ],
  "event": [
    {
      "@type": "MusicEvent",
      "name": "Harvest Moon Festival - Nymboida",
      "startDate": "2025-09-19",
      "endDate": "2025-09-20",
      "eventStatus": "https://schema.org/EventScheduled",
      "location": {
        "@type": "Place",
        "name": "Harvest Moon Festival, Nymboida"
      }
    },
    {
      "@type": "MusicEvent",
      "name": "Illuminate Jacaranda Festival Grafton - See Park",
      "startDate": "2025-10-31",
      "eventStatus": "https://schema.org/EventScheduled",
      "location": {
        "@type": "Place",
        "name": "See Park, Grafton"
      }
    },
    {
      "@type": "MusicEvent",
      "name": "World Tour",
      "startDate": "2026-03-16",
      "endDate": "2026-05-13",
      "eventStatus": "https://schema.org/EventScheduled"
    },
    {
      "@type": "MusicEvent",
      "name": "Live at Crown Hotel Grafton",
      "startDate": "2026-06-14",
      "eventStatus": "https://schema.org/EventScheduled",
      "location": {
        "@type": "Place",
        "name": "Crown Hotel Grafton"
      }
    },
    {
      "@type": "MusicEvent",
      "name": "Live at Rest Point Hotel Copmanhurst",
      "startDate": "2026-07-12",
      "eventStatus": "https://schema.org/EventScheduled",
      "location": {
        "@type": "Place",
        "name": "Rest Point Hotel Copmanhurst"
      }
    }
  ],
  "review": {
    "@type": "Review",
    "author": {
      "@type": "Person",
      "name": "Ray Arnott"
    },
    "reviewBody": "Congratulations on your new album 'Eye to Eye'. You haven't lost any of your sensitivity and ability to pen great lyrics and create wonderful music. I'm amazed at your ability to select the right instruments to enhance each track. I still have fond memories of the time we supported Yothu Yindi. Thanks for putting our collaboration on the album. Laugh Lots.... Love More....",
    "itemReviewed": {
      "@type": "MusicAlbum",
      "name": "Eye to Eye",
      "byArtist": {
        "@type": "Person",
        "name": "Phil Wakeling"
      }
    },
    "reviewRating": {
      "@type": "Rating"
    }
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5",
    "ratingCount": "1"
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();

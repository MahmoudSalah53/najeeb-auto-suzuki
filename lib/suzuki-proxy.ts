import { NextResponse } from "next/server";

const SUZUKI_UPSTREAM = "https://www.suzukinajeebauto.com";
const DEFAULT_CHROME_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const DEFAULT_MOBILE_CHROME_UA =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.6 Mobile/15E148 Safari/604.1";

const STATIC_FILE_EXT_RE =
  /\.(?:js|mjs|cjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|eot|otf|pdf|mp4|webm|json|xml|txt)$/i;

function getUpstreamUserAgent(incomingUa?: string | null): string {
  if (!incomingUa) return DEFAULT_CHROME_UA;
  if (/mobile|android|iphone|ipad/i.test(incomingUa)) {
    return DEFAULT_MOBILE_CHROME_UA;
  }
  return DEFAULT_CHROME_UA;
}

function buildHostShellHtml(localPath: string, search: string): string {
  const params = new URLSearchParams(search || "");
  params.set("__frame", "1");
  const initialFrameSrc = `${localPath}?${params.toString()}`;
  const defaultTitle = "Najeeb Auto Suzuki | نجيب أوتو سوزوكي";

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
  <meta name="robots" content="noindex, nofollow, noarchive" />
  <title>${defaultTitle}</title>
  <link rel="icon" href="/favicon.ico" sizes="32x32" />
  <style id="ep-tab-guard-style">html { visibility: hidden; }</style>
  <script>
    (function () {
      try {
        if (window.sessionStorage.getItem("__ep_tab_verified") !== "1") {
          var nextTarget = window.location.pathname + window.location.search + window.location.hash;
          window.location.replace("/__auth/reenter?next=" + encodeURIComponent(nextTarget));
          return;
        }
      } catch (e) {}
      window.__epTabAuthorized = true;
      var gs = document.getElementById("ep-tab-guard-style");
      if (gs) gs.remove();
    })();
  </script>
  <style>
    :root {
      --ep-bar-h: 38px;
    }
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #ffffff;
    }
    #eracoda-top-disclaimer {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      min-height: 38px;
      z-index: 2147483640;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 6px 14px;
      background: linear-gradient(90deg, #0b1424 0%, #101c33 50%, #0b1424 100%);
      border-bottom: 1px solid rgba(0, 180, 197, 0.4);
      color: #cbd5e1;
      font-family: system-ui, -apple-system, "Segoe UI", Tahoma, Roboto, sans-serif;
      font-size: 12.5px;
      line-height: 1.45;
      text-align: center;
      box-sizing: border-box;
      flex-wrap: wrap;
    }
    #eracoda-top-disclaimer .ep-top-logo {
      height: 20px;
      width: auto;
      display: block;
      flex: 0 0 auto;
    }
    #eracoda-top-disclaimer .ep-top-sep {
      width: 1px;
      height: 14px;
      background: rgba(255, 255, 255, 0.16);
      flex: 0 0 auto;
    }
    #eracoda-top-disclaimer strong {
      color: #ffffff;
      font-weight: 600;
    }
    #eracoda-top-disclaimer a {
      color: #22d3ee;
      font-weight: 600;
      text-decoration: none;
      direction: ltr;
      unicode-bidi: isolate;
      margin-inline-start: 4px;
    }
    #eracoda-top-disclaimer a:hover {
      text-decoration: underline;
    }
    #suzuki-live-frame {
      position: fixed;
      top: var(--ep-bar-h);
      left: 0;
      right: 0;
      bottom: 0;
      width: 100vw;
      height: calc(100vh - var(--ep-bar-h));
      border: none;
      margin: 0;
      padding: 0;
      z-index: 1;
      background: #ffffff;
    }
    #lk-iframe-embed-wrapper {
      bottom: 0 !important;
      right: 0 !important;
    }
    #eracoda-demo-notice-overlay {
      position: fixed;
      inset: 0;
      z-index: 2147483647;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: rgba(7, 12, 22, 0.76);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      font-family: system-ui, -apple-system, "Segoe UI", Tahoma, Roboto, sans-serif;
    }
    #eracoda-demo-notice-overlay.open {
      display: flex;
    }
    #eracoda-demo-notice-card {
      position: relative;
      width: 100%;
      max-width: 440px;
      background: linear-gradient(180deg, #101c33 0%, #0b1424 100%);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 16px;
      padding: 28px 24px 24px;
      color: #e2e8f0;
      text-align: center;
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55);
    }
    #eracoda-demo-notice-close {
      position: absolute;
      top: 12px;
      inset-inline-end: 12px;
      width: 32px;
      height: 32px;
      border: 0;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.06);
      color: #94a3b8;
      font-size: 20px;
      line-height: 1;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background .15s, color .15s;
    }
    #eracoda-demo-notice-close:hover {
      background: rgba(255, 255, 255, 0.14);
      color: #ffffff;
    }
    #eracoda-demo-notice-logo {
      height: 46px;
      width: auto;
      display: block;
      margin: 0 auto 16px;
    }
    #eracoda-demo-notice-title {
      margin: 0 0 10px;
      font-size: 18px;
      font-weight: 700;
      color: #ffffff;
    }
    #eracoda-demo-notice-body {
      margin: 0 0 22px;
      font-size: 14px;
      line-height: 1.8;
      color: #cbd5e1;
    }
    #eracoda-demo-notice-body strong {
      color: #22d3ee;
      font-weight: 600;
    }
    .eracoda-demo-actions {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    #eracoda-demo-notice-go {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      height: 44px;
      border-radius: 10px;
      background: #00b4c5;
      color: #0b1424;
      font-size: 14.5px;
      font-weight: 700;
      text-decoration: none;
      transition: background .15s;
    }
    #eracoda-demo-notice-go:hover {
      background: #22d3ee;
    }
    #eracoda-demo-notice-back {
      width: 100%;
      height: 42px;
      border-radius: 10px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(255, 255, 255, 0.04);
      color: #cbd5e1;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: background .15s, color .15s;
    }
    #eracoda-demo-notice-back:hover {
      background: rgba(255, 255, 255, 0.1);
      color: #ffffff;
    }
    /* Zain 360° viewer & Google Maps overlay (shown over page without routing away) */
    #udeal-zain-overlay {
      position: fixed;
      inset: 0;
      top: var(--ep-bar-h);
      z-index: 2147483645;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 18px;
      background: rgba(7, 12, 22, 0.72);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      font-family: system-ui, -apple-system, "Segoe UI", Tahoma, Roboto, sans-serif;
      box-sizing: border-box;
    }
    #udeal-zain-overlay.open {
      display: flex;
    }
    #udeal-zain-panel {
      width: 100%;
      max-width: 1120px;
      height: min(82vh, 760px);
      background: #0b1424;
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 16px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55);
    }
    .uz-overlay-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 16px;
      background: linear-gradient(90deg, #0e1c42 0%, #17295a 100%);
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
      color: #ffffff;
    }
    .uz-overlay-title-wrap {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }
    .uz-overlay-badge {
      background: #007cc5;
      color: #ffffff;
      font-size: 11.5px;
      font-weight: 700;
      padding: 3px 9px;
      border-radius: 999px;
      flex: 0 0 auto;
    }
    .uz-overlay-title {
      margin: 0;
      font-size: 15px;
      font-weight: 700;
      color: #ffffff;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .uz-overlay-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex: 0 0 auto;
    }
    .uz-overlay-ext {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.12);
      color: #ffffff;
      font-size: 12.5px;
      font-weight: 600;
      text-decoration: none;
      transition: background .15s;
    }
    .uz-overlay-ext:hover {
      background: rgba(255, 255, 255, 0.22);
    }
    .uz-overlay-close {
      width: 34px;
      height: 34px;
      border: 0;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.1);
      color: #ffffff;
      font-size: 20px;
      line-height: 1;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background .15s;
    }
    .uz-overlay-close:hover {
      background: rgba(255, 255, 255, 0.22);
    }
    #udeal-zain-iframe {
      flex: 1 1 auto;
      width: 100%;
      height: 100%;
      border: 0;
      background: #ffffff;
    }
    #udeal-zain-toast {
      position: fixed;
      top: calc(var(--ep-bar-h) + 12px);
      left: 50%;
      transform: translateX(-50%) translateY(-10px);
      z-index: 2147483644;
      padding: 8px 16px;
      border-radius: 999px;
      background: rgba(23, 41, 90, 0.94);
      color: #ffffff;
      border: 1px solid rgba(0, 124, 197, 0.55);
      font-family: system-ui, -apple-system, "Segoe UI", Tahoma, Roboto, sans-serif;
      font-size: 13px;
      font-weight: 600;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.28);
      opacity: 0;
      pointer-events: none;
      transition: opacity .22s ease, transform .22s ease;
    }
    #udeal-zain-toast.show {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
  </style>
</head>
<body>
  <div id="eracoda-top-disclaimer" dir="rtl">
    <img class="ep-top-logo" src="/udeal-logo-compact.png" alt="Udeal" />
    <span class="ep-top-sep" aria-hidden="true"></span>
    <span id="eracoda-top-disclaimer-text"></span>
  </div>

  <iframe
    id="suzuki-live-frame"
    src="about:blank"
    allow="fullscreen *; geolocation *; autoplay *; clipboard-write *"
  ></iframe>

  <div id="udeal-zain-toast" role="status" aria-live="polite"></div>

  <div id="udeal-zain-overlay" role="dialog" aria-modal="true" aria-labelledby="udeal-zain-overlay-title">
    <div id="udeal-zain-panel">
      <div class="uz-overlay-header">
        <div class="uz-overlay-title-wrap">
          <span class="uz-overlay-badge" id="udeal-zain-overlay-badge">360°</span>
          <h2 class="uz-overlay-title" id="udeal-zain-overlay-title"></h2>
        </div>
        <div class="uz-overlay-actions">
          <a id="udeal-zain-overlay-ext" class="uz-overlay-ext" href="#" target="_blank" rel="noopener noreferrer"></a>
          <button type="button" id="udeal-zain-overlay-close" class="uz-overlay-close" aria-label="Close">&times;</button>
        </div>
      </div>
      <iframe
        id="udeal-zain-iframe"
        src="about:blank"
        allow="fullscreen *; autoplay *; geolocation *; gyroscope *; accelerometer *; xr-spatial-tracking *"
        allowfullscreen
      ></iframe>
    </div>
  </div>

  <div id="eracoda-demo-notice-overlay" role="dialog" aria-modal="true" aria-labelledby="eracoda-demo-notice-title">
    <div id="eracoda-demo-notice-card">
      <button type="button" id="eracoda-demo-notice-close" aria-label="Close">&times;</button>
      <img id="eracoda-demo-notice-logo" src="/udeal-logo-dark.png" alt="Udeal" />
      <h2 id="eracoda-demo-notice-title">هذا الموقع للعرض والتجربة فقط</h2>
      <p id="eracoda-demo-notice-body"></p>
      <div class="eracoda-demo-actions">
        <a id="eracoda-demo-notice-go" href="https://www.suzukinajeebauto.com/" target="_blank" rel="noopener noreferrer"></a>
        <button type="button" id="eracoda-demo-notice-back"></button>
      </div>
    </div>
  </div>

  <script>
    (function () {
      if (!window.__epTabAuthorized) return;
      var INITIAL_FRAME_SRC = ${JSON.stringify(initialFrameSrc)};
      var frame = document.getElementById("suzuki-live-frame");
      var topBar = document.getElementById("eracoda-top-disclaimer");
      var topBarText = document.getElementById("eracoda-top-disclaimer-text");
      var noticeOverlay = document.getElementById("eracoda-demo-notice-overlay");
      var noticeCard = document.getElementById("eracoda-demo-notice-card");
      var noticeTitle = document.getElementById("eracoda-demo-notice-title");
      var noticeBody = document.getElementById("eracoda-demo-notice-body");
      var noticeGo = document.getElementById("eracoda-demo-notice-go");
      var noticeBack = document.getElementById("eracoda-demo-notice-back");
      var noticeClose = document.getElementById("eracoda-demo-notice-close");
      var zainOverlay = document.getElementById("udeal-zain-overlay");
      var zainPanel = document.getElementById("udeal-zain-panel");
      var zainBadge = document.getElementById("udeal-zain-overlay-badge");
      var zainTitle = document.getElementById("udeal-zain-overlay-title");
      var zainExt = document.getElementById("udeal-zain-overlay-ext");
      var zainClose = document.getElementById("udeal-zain-overlay-close");
      var zainIframe = document.getElementById("udeal-zain-iframe");
      var zainToast = document.getElementById("udeal-zain-toast");
      var zainToastTimer = null;
      var currentLang = "ar";

      function detectStoredLang() {
        try {
          var stored = (window.localStorage.getItem("i18nextLng") || "").toLowerCase();
          if (stored.startsWith("en")) return "en";
          if (stored.startsWith("ar")) return "ar";
        } catch (e) {}
        return "ar";
      }

      function syncTopBarHeight() {
        if (!topBar) return;
        var h = topBar.offsetHeight || 38;
        document.documentElement.style.setProperty("--ep-bar-h", h + "px");
      }

      function updateTopDisclaimerBar(langHint) {
        if (!topBar || !topBarText) return;
        var activeLang =
          langHint === "ar" || langHint === "en"
            ? langHint
            : currentLang || detectStoredLang();
        currentLang = activeLang;

        if (activeLang === "en") {
          document.documentElement.lang = "en";
          document.documentElement.dir = "ltr";
          topBar.setAttribute("dir", "ltr");
          topBarText.innerHTML =
            '<strong>Technical Demo</strong> by Udeal for AI voice assistant preview — Not the official Najeeb Auto Suzuki website. Visit <a href="https://www.suzukinajeebauto.com/" target="_blank" rel="noopener noreferrer">suzukinajeebauto.com</a>';
        } else {
          document.documentElement.lang = "ar";
          document.documentElement.dir = "rtl";
          topBar.setAttribute("dir", "rtl");
          topBarText.innerHTML =
            'هذه <strong>بيئة عرض وتجربة تقنية</strong> من Udeal لاستعراض المساعد الصوتي، وليست الموقع الرسمي لنجيب أوتو سوزوكي — للموقع الرسمي: <a href="https://www.suzukinajeebauto.com/" target="_blank" rel="noopener noreferrer">suzukinajeebauto.com</a>';
        }
        syncTopBarHeight();
      }

      updateTopDisclaimerBar(detectStoredLang());
      window.addEventListener("resize", syncTopBarHeight);

      if (frame) {
        frame.src = INITIAL_FRAME_SRC;
      }

      window.__showEraCodaDemoModal = function (preferredLang) {
        if (!noticeOverlay || !noticeCard) return;
        var activeLang =
          preferredLang === "ar" || preferredLang === "en"
            ? preferredLang
            : currentLang || detectStoredLang();

        if (activeLang === "en") {
          noticeCard.setAttribute("dir", "ltr");
          noticeTitle.textContent = "Demo Environment Only";
          noticeBody.innerHTML =
            "This site is a technical demo by <strong>Udeal</strong> to showcase the AI voice assistant. Live booking and inquiry submissions are disabled here. To submit a real request, please visit the official Najeeb Auto Suzuki website.";
          noticeGo.textContent = "Go to Official Najeeb Auto Suzuki (suzukinajeebauto.com)";
          noticeGo.setAttribute("href", "https://www.suzukinajeebauto.com/");
          noticeBack.textContent = "Continue Browsing";
        } else {
          noticeCard.setAttribute("dir", "rtl");
          noticeTitle.textContent = "هذا الموقع للعرض والتجربة فقط";
          noticeBody.innerHTML =
            "هذه بيئة عرض تقنية مقدّمة من <strong>Udeal</strong> لتجربة المساعد الصوتي الذكي، ولا يتم إرسال طلبات الحجز أو التواصل الفعلية من خلالها. لإرسال طلب حقيقي يُرجى التوجه إلى الموقع الرسمي لنجيب أوتو سوزوكي.";
          noticeGo.textContent = "التوجه إلى موقع نجيب أوتو سوزوكي الرسمي (suzukinajeebauto.com)";
          noticeGo.setAttribute("href", "https://www.suzukinajeebauto.com/");
          noticeBack.textContent = "العودة للتصفح";
        }
        noticeOverlay.classList.add("open");
      };
      window.__showEraCodaCheckoutModal = window.__showEraCodaDemoModal;

      function closeDemoModal() {
        if (noticeOverlay) noticeOverlay.classList.remove("open");
      }

      if (noticeClose) noticeClose.addEventListener("click", closeDemoModal);
      if (noticeBack) noticeBack.addEventListener("click", closeDemoModal);
      if (noticeOverlay) {
        noticeOverlay.addEventListener("click", function (ev) {
          if (ev.target === noticeOverlay) closeDemoModal();
        });
      }
      function closeZainOverlay() {
        if (zainOverlay) zainOverlay.classList.remove("open");
        if (zainIframe) zainIframe.src = "about:blank";
      }

      function showZainToast(label, lang) {
        if (!zainToast || !label) return;
        zainToast.setAttribute("dir", lang === "en" ? "ltr" : "rtl");
        zainToast.textContent = label;
        zainToast.classList.add("show");
        if (zainToastTimer) clearTimeout(zainToastTimer);
        zainToastTimer = setTimeout(function () {
          zainToast.classList.remove("show");
        }, 2800);
      }

      function resolveMapEmbedUrl(rawUrl, title, lang) {
        var u = String(rawUrl || "").trim();
        var lowerU = u.toLowerCase();
        if (lowerU.indexOf("google.com/maps/embed") !== -1 || lowerU.indexOf("output=embed") !== -1) {
          return u;
        }
        var hl = lang === "en" ? "en" : "ar";
        try {
          var parsed = new URL(u);
          var qParam = parsed.searchParams.get("q") || parsed.searchParams.get("query");
          if (qParam) {
            return "https://maps.google.com/maps?q=" + encodeURIComponent(qParam) + "&hl=" + hl + "&z=15&output=embed";
          }
          var atMatch = parsed.pathname.match(/@(-?\\d+(?:\\.\\d+)?),(-?\\d+(?:\\.\\d+)?)/);
          if (atMatch) {
            return "https://maps.google.com/maps?q=" + atMatch[1] + "," + atMatch[2] + "&hl=" + hl + "&z=15&output=embed";
          }
        } catch (e) {}
        var query = (title ? title + " " : "") + "Suzuki Najeeb Auto Saudi Arabia";
        return "https://maps.google.com/maps?q=" + encodeURIComponent(query) + "&hl=" + hl + "&z=14&output=embed";
      }

      window.__suzukiCloseOverlay = closeZainOverlay;

      if (zainClose) zainClose.addEventListener("click", closeZainOverlay);
      if (zainOverlay) {
        zainOverlay.addEventListener("click", function (ev) {
          if (ev.target === zainOverlay) closeZainOverlay();
        });
      }

      window.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape") {
          closeDemoModal();
          closeZainOverlay();
        }
      });

      function toFrameUrl(pathname, search, hash) {
        var params = new URLSearchParams(search || "");
        params.set("__frame", "1");
        var qs = params.toString();
        return pathname + (qs ? "?" + qs : "") + (hash || "");
      }

      // Clean any leftover __frame param from the top-level browser URL bar
      try {
        var topUrl = new URL(window.location.href);
        if (topUrl.searchParams.has("__frame")) {
          topUrl.searchParams.delete("__frame");
          var cleanTop =
            topUrl.pathname +
            (topUrl.searchParams.toString() ? "?" + topUrl.searchParams.toString() : "") +
            topUrl.hash;
          window.history.replaceState(null, "", cleanTop);
        }
      } catch (e) {}

      if (window.location.hash && frame) {
        frame.src = toFrameUrl(window.location.pathname, window.location.search, window.location.hash);
      }

      window.__suzukiCurrentUrl =
        "https://www.suzukinajeebauto.com" +
        window.location.pathname +
        window.location.search +
        window.location.hash;

      window.__suzukiLiveNavigate = function (rawUrl) {
        try {
          var parsed = new URL(rawUrl, window.location.origin);

          var isSuzukiHost =
            parsed.hostname === "suzukinajeebauto.com" ||
            parsed.hostname === "www.suzukinajeebauto.com" ||
            parsed.origin === window.location.origin;

          if (!isSuzukiHost) {
            return false;
          }

          var targetPath = parsed.pathname || "/";
          var targetSearchParams = new URLSearchParams(parsed.search || "");
          targetSearchParams.delete("__frame");
          var targetSearch = targetSearchParams.toString()
            ? "?" + targetSearchParams.toString()
            : "";
          var targetHash = parsed.hash || "";
          var cleanUrl = targetPath + targetSearch + targetHash;

          window.history.pushState(null, "", cleanUrl);
          window.__suzukiCurrentUrl = "https://www.suzukinajeebauto.com" + cleanUrl;

          if (frame) {
            try {
              var currentFrameLoc = frame.contentWindow && frame.contentWindow.location;
              if (
                currentFrameLoc &&
                currentFrameLoc.origin === window.location.origin &&
                currentFrameLoc.pathname === targetPath &&
                targetHash
              ) {
                currentFrameLoc.hash = targetHash;
                return true;
              }
              if (
                frame.contentWindow &&
                typeof frame.contentWindow.__suzukiSpaNavigate === "function"
              ) {
                var spaOk = frame.contentWindow.__suzukiSpaNavigate(cleanUrl);
                if (spaOk) {
                  return true;
                }
              }
            } catch (e) {}

            frame.src = toFrameUrl(targetPath, targetSearch, targetHash);
          }
          return true;
        } catch (err) {
          console.error("[Suzuki Live Proxy] Navigation error:", err);
          return false;
        }
      };

      // Backward-compatible navigation aliases
      window.__niceoneLiveNavigate = window.__suzukiLiveNavigate;
      window.__alawalyLiveNavigate = window.__suzukiLiveNavigate;

      // Track last agent-initiated navigation so page_changed only fires on visitor navigation
      window.__suzukiLastAgentNav = { route: "", at: 0 };

      window.__suzukiZainNavigate = function (req) {
        try {
          if (!req || typeof req !== "object") {
            return { ok: false, error: "Invalid navigate payload" };
          }
          var action = String(req.action || "navigate").toLowerCase();
          var kind = String(req.kind || "page").toLowerCase();
          var lang = req.lang === "en" ? "en" : "ar";
          var title = String(req.title || "").trim();
          var rawUrl = String(req.url || "").trim();
          var rawRoute = String(req.route || "").trim();
          var useOverlay =
            req.new_tab === true ||
            action === "open_360" ||
            kind === "view_360" ||
            kind === "map";

          if (useOverlay) {
            var targetHref = rawUrl || rawRoute;
            if (!targetHref) {
              return { ok: false, error: "Missing url for overlay" };
            }
            if (!zainOverlay || !zainIframe) {
              window.open(targetHref, "_blank", "noopener,noreferrer");
              return { ok: true };
            }

            if (zainPanel) zainPanel.setAttribute("dir", lang === "en" ? "ltr" : "rtl");
            if (zainBadge) {
              zainBadge.textContent =
                kind === "map"
                  ? lang === "en"
                    ? "Map"
                    : "الموقع"
                  : "360°";
            }
            if (zainTitle) {
              zainTitle.textContent =
                title ||
                (kind === "map"
                  ? lang === "en"
                    ? "Branch Location"
                    : "موقع الفرع"
                  : lang === "en"
                    ? "360° Interactive View"
                    : "عرض 360° تفاعلي");
            }
            if (zainExt) {
              zainExt.setAttribute("href", targetHref);
              zainExt.textContent =
                kind === "map"
                  ? lang === "en"
                    ? "Open in Google Maps ↗"
                    : "فتح في خرائط جوجل ↗"
                  : lang === "en"
                    ? "Open in New Tab ↗"
                    : "فتح في نافذة جديدة ↗";
            }

            var embedSrc =
              kind === "map"
                ? resolveMapEmbedUrl(targetHref, title, lang)
                : targetHref;
            zainIframe.src = embedSrc;
            zainOverlay.classList.add("open");
            return { ok: true };
          }

          // Regular in-site navigation: close any open overlay first
          closeZainOverlay();

          var targetPath = rawRoute;
          if (!targetPath && rawUrl) {
            try {
              var parsedUrl = new URL(rawUrl, window.location.origin);
              targetPath = parsedUrl.pathname + parsedUrl.search + parsedUrl.hash;
            } catch (e) {}
          }
          if (!targetPath) {
            return { ok: false, error: "Missing route or url" };
          }

          var normalizedPath = targetPath;
          try {
            var normUrl = new URL(targetPath, window.location.origin);
            normUrl.searchParams.delete("__frame");
            normalizedPath =
              (normUrl.pathname || "/") +
              (normUrl.searchParams.toString() ? "?" + normUrl.searchParams.toString() : "") +
              (normUrl.hash || "");
            window.__suzukiLastAgentNav = {
              route: normUrl.pathname || "/",
              at: Date.now(),
            };
          } catch (e) {
            window.__suzukiLastAgentNav = {
              route: targetPath.split("?")[0].split("#")[0] || "/",
              at: Date.now(),
            };
          }

          // Sync requested language if provided
          if (req.lang === "ar" || req.lang === "en") {
            try {
              window.localStorage.setItem("i18nextLng", req.lang);
            } catch (e) {}
            updateTopDisclaimerBar(req.lang);
            try {
              if (
                frame &&
                frame.contentWindow &&
                typeof frame.contentWindow.__suzukiSetLang === "function"
              ) {
                frame.contentWindow.__suzukiSetLang(req.lang);
              }
            } catch (e) {}
          }

          var navOk = window.__suzukiLiveNavigate(normalizedPath);
          if (!navOk) {
            return { ok: false, error: "Navigation rejected for target: " + normalizedPath };
          }

          if (title) {
            showZainToast(title, lang);
          }
          return { ok: true };
        } catch (err) {
          return {
            ok: false,
            error: err && err.message ? err.message : String(err),
          };
        }
      };

      window.addEventListener("message", function (event) {
        if (!event.data || !event.data.type) return;

        if (event.data.type === "suzuki-frame-load") {
          var path = event.data.path || "/";
          var searchParams = new URLSearchParams(event.data.search || "");
          searchParams.delete("__frame");
          var search = searchParams.toString() ? "?" + searchParams.toString() : "";
          var hash = event.data.hash || "";
          var title = event.data.title;
          var cleanUrl = path + search + hash;

          if (
            window.location.pathname + window.location.search + window.location.hash !==
            cleanUrl
          ) {
            window.history.replaceState(null, "", cleanUrl);
          }
          if (title) {
            document.title = title;
          }
          window.__suzukiCurrentUrl = "https://www.suzukinajeebauto.com" + cleanUrl;
          if (event.data.lang === "ar" || event.data.lang === "en") {
            updateTopDisclaimerBar(event.data.lang);
          }
        }

        if (event.data.type === "suzuki-frame-lang") {
          if (event.data.lang === "ar" || event.data.lang === "en") {
            updateTopDisclaimerBar(event.data.lang);
          }
        }

        if (event.data.type === "suzuki-frame-navigate" && event.data.url) {
          window.__suzukiLiveNavigate(event.data.url);
        }

        if (event.data.type === "suzuki-demo-submit-blocked") {
          window.__showEraCodaDemoModal(event.data.lang);
        }
      });

      window.addEventListener("popstate", function () {
        if (!frame) return;
        var cleanUrl =
          window.location.pathname + window.location.search + window.location.hash;
        window.__suzukiCurrentUrl = "https://www.suzukinajeebauto.com" + cleanUrl;
        try {
          if (
            frame.contentWindow &&
            typeof frame.contentWindow.__suzukiSpaNavigate === "function"
          ) {
            if (frame.contentWindow.__suzukiSpaNavigate(cleanUrl)) {
              return;
            }
          }
        } catch (e) {}
        frame.src = toFrameUrl(
          window.location.pathname,
          window.location.search,
          window.location.hash,
        );
      });
    })();
  </script>

  <script>
    (function () {
      if (!window.__epTabAuthorized) return;
      var s = document.createElement("script");
      s.src = "/page-automation.js";
      s.setAttribute("data-lk-sandbox-id", window.location.origin);
      document.body.appendChild(s);
    })();
  </script>
</body>
</html>`;
}

function transformSuzukiHtml(html: string): string {
  let output = html;

  // Fix relative stylesheet link ("style.css") so it resolves from root on nested routes (/vehicles/1, /offers/xyz, etc.)
  output = output.replace(
    /href=(["'])style\.css\1/gi,
    (_match, quote) => `href=${quote}/style.css${quote}`,
  );

  // Rewrite absolute suzukinajeebauto.com links/srcs to same-origin relative paths
  output = output.replace(
    /href=(["'])https?:\/\/(?:www\.)?suzukinajeebauto\.com(\/[^"']*)?\1/gi,
    (_match, quote, path) => `href=${quote}${path || "/"}${quote}`,
  );
  output = output.replace(
    /src=(["'])https?:\/\/(?:www\.)?suzukinajeebauto\.com(\/[^"']*)?\1/gi,
    (_match, quote, path) => `src=${quote}${path || "/"}${quote}`,
  );

  const bridgeScript = `
<script>
  (function () {
    // 1. Strip internal __frame=1 query param before React Router boots
    try {
      var initUrl = new URL(window.location.href);
      if (initUrl.searchParams.has("__frame")) {
        initUrl.searchParams.delete("__frame");
        var cleanInit =
          initUrl.pathname +
          (initUrl.searchParams.toString() ? "?" + initUrl.searchParams.toString() : "") +
          initUrl.hash;
        window.history.replaceState(null, "", cleanInit);
      }
    } catch (e) {}

    function detectCurrentLang() {
      try {
        if (document.body && document.body.classList.contains("ltr")) return "en";
        if (document.body && document.body.classList.contains("rtl")) return "ar";
        var docDir = (document.documentElement.getAttribute("dir") || "").toLowerCase();
        if (docDir === "ltr") return "en";
        if (docDir === "rtl") return "ar";
        var stored = (window.localStorage.getItem("i18nextLng") || "").toLowerCase();
        if (stored.startsWith("en")) return "en";
        if (stored.startsWith("ar")) return "ar";
      } catch (e) {}
      return "ar";
    }

    function notifyDemoSubmitBlocked() {
      var lang = detectCurrentLang();
      if (window.parent && window.parent !== window) {
        window.parent.postMessage(
          { type: "suzuki-demo-submit-blocked", lang: lang },
          "*"
        );
      } else {
        window.alert(
          lang === "en"
            ? "Demo environment only by Udeal. Please visit https://www.suzukinajeebauto.com/ to submit real inquiries or bookings."
            : "هذا الموقع للعرض والتجربة فقط من Udeal. لإرسال طلبات حقيقية يرجى زيارة الموقع الرسمي https://www.suzukinajeebauto.com/"
        );
      }
    }

    function isBlockedLeadPost(method, urlStr) {
      var upper = String(method || "GET").toUpperCase();
      if (upper === "GET" || upper === "HEAD" || upper === "OPTIONS") return false;
      var u = String(urlStr || "").toLowerCase();
      return u.indexOf("najeebapi.suzukinajeebauto.com/api/") !== -1;
    }

    // 2. Rewrite upstream APIs through same-origin proxy (avoiding CORS) and guard live CRM POST submissions
    function rewriteUpstreamUrl(rawUrl) {
      if (typeof rawUrl !== "string") return rawUrl;
      if (
        rawUrl.startsWith("https://api.admin-panel.nhcholding.com") ||
        rawUrl.startsWith("https://najeebapi.suzukinajeebauto.com") ||
        rawUrl.startsWith("https://nhcrm.cloud")
      ) {
        return "/api/suzuki-upstream?url=" + encodeURIComponent(rawUrl);
      }
      if (rawUrl.startsWith("https://www.suzukinajeebauto.com/")) {
        return rawUrl.slice("https://www.suzukinajeebauto.com".length);
      }
      if (rawUrl.startsWith("https://suzukinajeebauto.com/")) {
        return rawUrl.slice("https://suzukinajeebauto.com".length);
      }
      return rawUrl;
    }

    var origOpen = XMLHttpRequest.prototype.open;
    var origSend = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.open = function (method, url) {
      var args = Array.prototype.slice.call(arguments);
      var urlStr =
        typeof url === "string"
          ? url
          : url && typeof url.toString === "function"
            ? url.toString()
            : "";
      this.__epMethod = String(method || "GET").toUpperCase();
      this.__epUrl = urlStr;
      if (urlStr) {
        args[1] = rewriteUpstreamUrl(urlStr);
      }
      return origOpen.apply(this, args);
    };
    XMLHttpRequest.prototype.send = function () {
      if (isBlockedLeadPost(this.__epMethod, this.__epUrl)) {
        notifyDemoSubmitBlocked();
        try {
          Object.defineProperty(this, "readyState", { value: 4, configurable: true });
          Object.defineProperty(this, "status", { value: 403, configurable: true });
          Object.defineProperty(this, "responseText", {
            value: JSON.stringify({ demoBlocked: true }),
            configurable: true,
          });
          Object.defineProperty(this, "response", {
            value: JSON.stringify({ demoBlocked: true }),
            configurable: true,
          });
        } catch (e) {}
        var self = this;
        setTimeout(function () {
          try {
            if (typeof self.onreadystatechange === "function") self.onreadystatechange();
            if (typeof self.onload === "function") self.onload();
            self.dispatchEvent(new Event("load"));
            self.dispatchEvent(new Event("loadend"));
          } catch (e) {}
        }, 0);
        return;
      }
      return origSend.apply(this, arguments);
    };

    var origFetch = window.fetch;
    if (origFetch) {
      window.fetch = function (input, init) {
        var reqUrl =
          typeof input === "string"
            ? input
            : input && typeof input === "object" && typeof input.url === "string"
              ? input.url
              : "";
        var reqMethod =
          (init && init.method) ||
          (input && typeof input === "object" && input.method) ||
          "GET";

        if (isBlockedLeadPost(reqMethod, reqUrl)) {
          notifyDemoSubmitBlocked();
          return Promise.resolve(
            new Response(JSON.stringify({ demoBlocked: true }), {
              status: 403,
              headers: { "Content-Type": "application/json" },
            })
          );
        }

        if (typeof input === "string") {
          input = rewriteUpstreamUrl(input);
        } else if (input && typeof input === "object" && typeof input.url === "string") {
          var newUrl = rewriteUpstreamUrl(input.url);
          if (newUrl !== input.url) {
            input = new Request(newUrl, input);
          }
        }
        return origFetch.call(this, input, init);
      };
    }

    // 3. Sync navigation state & language with parent Host Shell
    var notifyTimer = null;
    var lastNotifiedLang = "";
    function notifyParent() {
      if (!window.parent || window.parent === window) return;
      if (notifyTimer) clearTimeout(notifyTimer);
      notifyTimer = setTimeout(function () {
        notifyTimer = null;
        var sp = new URLSearchParams(window.location.search || "");
        sp.delete("__frame");
        var cleanSearch = sp.toString() ? "?" + sp.toString() : "";
        var lang = detectCurrentLang();
        lastNotifiedLang = lang;
        window.parent.postMessage(
          {
            type: "suzuki-frame-load",
            path: window.location.pathname || "/",
            search: cleanSearch,
            hash: window.location.hash || "",
            title: document.title || "",
            lang: lang,
          },
          "*"
        );
      }, 100);
    }

    function notifyLangIfChanged() {
      if (!window.parent || window.parent === window) return;
      var lang = detectCurrentLang();
      if (lang !== lastNotifiedLang) {
        lastNotifiedLang = lang;
        window.parent.postMessage(
          { type: "suzuki-frame-lang", lang: lang },
          "*"
        );
      }
    }

    var origPushState = history.pushState;
    history.pushState = function () {
      var ret = origPushState.apply(this, arguments);
      setTimeout(notifyParent, 40);
      return ret;
    };

    var origReplaceState = history.replaceState;
    history.replaceState = function () {
      var ret = origReplaceState.apply(this, arguments);
      setTimeout(notifyParent, 40);
      return ret;
    };

    document.addEventListener("DOMContentLoaded", function () {
      notifyParent();
      setTimeout(notifyLangIfChanged, 250);
      setTimeout(notifyLangIfChanged, 900);
      try {
        var obs = new MutationObserver(notifyLangIfChanged);
        if (document.body) {
          obs.observe(document.body, { attributes: true, attributeFilter: ["class", "dir"] });
        }
        obs.observe(document.documentElement, { attributes: true, attributeFilter: ["dir", "lang"] });
      } catch (e) {}
    });
    window.addEventListener("load", function () {
      notifyParent();
      setTimeout(notifyLangIfChanged, 300);
    });
    window.addEventListener("storage", notifyLangIfChanged);
    window.addEventListener("hashchange", notifyParent);
    window.addEventListener("popstate", notifyParent);

    // 4. Instant client-side SPA navigation & language sync for React Router
    window.__suzukiSpaNavigate = function (targetUrl) {
      try {
        var parsed = new URL(targetUrl, window.location.origin);
        var cleanTarget = parsed.pathname + parsed.search + parsed.hash;
        origPushState.call(history, null, "", cleanTarget);
        window.dispatchEvent(new PopStateEvent("popstate", { state: null }));
        window.scrollTo(0, 0);
        setTimeout(notifyParent, 80);
        setTimeout(notifyParent, 350);
        return true;
      } catch (e) {
        return false;
      }
    };

    window.__suzukiSetLang = function (lang) {
      try {
        if (lang !== "ar" && lang !== "en") return false;
        window.localStorage.setItem("i18nextLng", lang);
        var cur = detectCurrentLang();
        if (cur !== lang) {
          // Click the Suzuki header language switcher button if present so React i18next updates live
          var candidates = document.querySelectorAll("button, a, span, div");
          for (var i = 0; i < candidates.length; i++) {
            var el = candidates[i];
            if (el.children && el.children.length > 2) continue;
            var txt = (el.textContent || "").trim();
            if (
              (lang === "ar" && (txt === "العربية" || txt === "AR")) ||
              (lang === "en" && (txt === "EN" || txt === "English"))
            ) {
              el.click();
              break;
            }
          }
        }
        return true;
      } catch (e) {
        return false;
      }
    };

    // Fallback: if this page is ever rendered at top-level directly, ensure Voice Agent is injected
    if (window.self === window.top) {
      window.addEventListener("DOMContentLoaded", function () {
        if (!document.querySelector('script[src="/page-automation.js"]')) {
          var s = document.createElement("script");
          s.src = "/page-automation.js";
          s.setAttribute("data-lk-sandbox-id", window.location.origin);
          document.body.appendChild(s);
        }
      });
    }

    // Intercept clicks on absolute suzukinajeebauto.com links to keep them inside same-origin proxy
    document.addEventListener(
      "click",
      function (e) {
        var target = e.target;
        if (!target || typeof target.closest !== "function") return;
        var link = target.closest("a[href]");
        if (!link) return;
        var rawHref = link.getAttribute("href") || "";
        if (
          !rawHref ||
          rawHref.startsWith("#") ||
          rawHref.startsWith("mailto:") ||
          rawHref.startsWith("tel:") ||
          rawHref.startsWith("javascript:")
        ) {
          return;
        }
        try {
          var parsed = new URL(rawHref, window.location.origin);
          if (
            parsed.hostname === "suzukinajeebauto.com" ||
            parsed.hostname === "www.suzukinajeebauto.com"
          ) {
            e.preventDefault();
            e.stopPropagation();
            var localTarget = (parsed.pathname || "/") + parsed.search + parsed.hash;
            if (!window.__suzukiSpaNavigate(localTarget)) {
              window.location.href = localTarget;
            }
          }
        } catch (err) {}
      },
      true
    );
  })();
</script>`;

  if (/<head[^>]*>/i.test(output)) {
    output = output.replace(/<head[^>]*>/i, (match) => `${match}${bridgeScript}`);
  } else {
    output = bridgeScript + output;
  }

  return output;
}

export async function handleSuzukiProxyRequest(
  request: Request,
  _slug?: string[],
): Promise<Response> {
  const requestUrl = new URL(request.url);
  const localPath = requestUrl.pathname || "/";
  void _slug;

  const upstreamSearchParams = new URLSearchParams(requestUrl.searchParams);
  upstreamSearchParams.delete("__frame");
  const cleanSearch = upstreamSearchParams.toString()
    ? `?${upstreamSearchParams.toString()}`
    : "";

  // Proxy static assets directly with proper Referer (bypasses Cloudflare hotlink 403)
  if (
    STATIC_FILE_EXT_RE.test(localPath) ||
    localPath.startsWith("/static/") ||
    localPath.startsWith("/locales/") ||
    localPath.startsWith("/images/") ||
    localPath.startsWith("/img/") ||
    localPath.startsWith("/assets/")
  ) {
    const assetUrl = `${SUZUKI_UPSTREAM}${localPath}${cleanSearch}`;
    try {
      const fetchHeaders: Record<string, string> = {
        "User-Agent": getUpstreamUserAgent(request.headers.get("user-agent")),
        Accept: request.headers.get("accept") || "*/*",
        Referer: `${SUZUKI_UPSTREAM}/`,
        Origin: SUZUKI_UPSTREAM,
      };
      const rangeHeader = request.headers.get("range");
      if (rangeHeader) {
        fetchHeaders["Range"] = rangeHeader;
      }

      const upstreamRes = await fetch(assetUrl, {
        method: request.method,
        headers: fetchHeaders,
        cache: "no-store",
      });
      const body = request.method === "HEAD" ? null : await upstreamRes.arrayBuffer();
      const headers = new Headers({
        "Content-Type":
          upstreamRes.headers.get("content-type") || "application/octet-stream",
        "Cache-Control":
          upstreamRes.headers.get("cache-control") || "public, max-age=3600",
      });
      const contentRange = upstreamRes.headers.get("content-range");
      if (contentRange) headers.set("Content-Range", contentRange);
      const acceptRanges = upstreamRes.headers.get("accept-ranges");
      if (acceptRanges) headers.set("Accept-Ranges", acceptRanges);

      return new NextResponse(body, {
        status: upstreamRes.status,
        headers,
      });
    } catch (error) {
      console.error("[Suzuki Proxy] Asset fetch failed:", assetUrl, error);
      return new NextResponse("Asset fetch failed", { status: 502 });
    }
  }

  const secFetchDest = request.headers.get("sec-fetch-dest");
  const isFrameRequest =
    secFetchDest === "iframe" ||
    (secFetchDest !== "document" && requestUrl.searchParams.get("__frame") === "1");

  // Top-level browser navigation -> Serve persistent Host Shell with EraCoda bar + Voice Agent
  if (!isFrameRequest) {
    const shellHtml = buildHostShellHtml(localPath, cleanSearch);
    return new NextResponse(shellHtml, {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store, no-cache, must-revalidate",
        Vary: "Sec-Fetch-Dest",
      },
    });
  }

  // Inside iframe: fetch live SPA HTML from suzukinajeebauto.com
  const incomingUa = request.headers.get("user-agent");
  const upstreamUrl = `${SUZUKI_UPSTREAM}${localPath}${cleanSearch}`;

  try {
    const upstreamRes = await fetch(upstreamUrl, {
      method: request.method,
      headers: {
        "User-Agent": getUpstreamUserAgent(incomingUa),
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
        "Accept-Language": request.headers.get("accept-language") || "ar,en-US;q=0.9,en;q=0.8",
      },
      cache: "no-store",
    });

    const contentType = upstreamRes.headers.get("content-type") || "text/html; charset=utf-8";
    if (!contentType.toLowerCase().includes("text/html")) {
      const buf = await upstreamRes.arrayBuffer();
      return new NextResponse(buf, {
        status: upstreamRes.status,
        headers: {
          "Content-Type": contentType,
          "Cache-Control": "no-store, no-cache, must-revalidate",
        },
      });
    }

    const rawHtml = await upstreamRes.text();
    const transformedHtml = transformSuzukiHtml(rawHtml);

    return new NextResponse(transformedHtml, {
      status: upstreamRes.status,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store, no-cache, must-revalidate",
        Vary: "Sec-Fetch-Dest",
      },
    });
  } catch (error) {
    console.error("[Suzuki Proxy] Error fetching upstream:", upstreamUrl, error);
    return new NextResponse(
      `<!DOCTYPE html><html lang="ar" dir="rtl"><body style="background:#ffffff;color:#111;font-family:sans-serif;display:grid;place-items:center;height:100vh;margin:0;"><div>تعذر الاتصال بموقع نجيب أوتو سوزوكي حالياً، يرجى المحاولة مرة أخرى.</div></body></html>`,
      {
        status: 502,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store, no-cache, must-revalidate",
        },
      },
    );
  }
}

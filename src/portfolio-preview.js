// Register before React mounts. A parent can request a preview before the
// catalogue renders, or after the browser has already cached its cover.
export function installPortfolioPreview(frame) {
  const { parent, document, location } = frame;
  const path = location.pathname;
  if (parent === frame || !["/", "/shop", "/shop/"].includes(path)) return;

  const origins = new Set(["https://changjianxiong.com", "https://www.changjianxiong.com"]);
  if (process.env.REACT_APP_LOCAL_PORTFOLIO_PREVIEW === "true" &&
      location.origin === "http://127.0.0.1:4332") {
    origins.add("http://127.0.0.1:4321");
  }

  const shop = path !== "/";
  const cover = shop ? ".shop-product-grid .product-card:first-child" : ".home-hero";
  const label = shop ? ".product-card__name" : "h1";
  let recipient;
  let decoding;
  const observer = new MutationObserver(checkCover);

  function finish(state) {
    observer.disconnect();
    document.removeEventListener("load", checkCover, true);
    document.removeEventListener("error", checkCover, true);
    if (recipient && location.pathname === path) {
      parent.postMessage({ type: "portfolio-preview-" + state, project: "crwn", path }, recipient);
    }
    recipient = null;
  }

  async function checkCover() {
    const card = document.querySelector(cover);
    if (!recipient || !card?.querySelector(label)?.textContent.trim()) return;
    const image = card.querySelector("img");
    // CatalogImage retries from its fallback before rendering this placeholder.
    if (!image) {
      if (card.querySelector(".catalog-image-placeholder")) finish("error");
      return;
    }
    if (image.loading === "lazy") image.loading = "eager";
    if (!image.complete || decoding) return;
    if (!image.naturalWidth) {
      if (!shop) finish("error");
      return;
    }
    const source = image.currentSrc;
    decoding = true;
    let result = "ready";
    try {
      await image.decode?.();
    } catch {
      result = "error";
    }
    decoding = false;
    if (!image.isConnected || image.currentSrc !== source) {
      checkCover();
      return;
    }
    finish(result);
  }

  frame.addEventListener("message", ({ source, origin, data }) => {
    if (source !== parent || !origins.has(origin) || location.pathname !== path ||
        data?.type !== "portfolio-preview-request" || data.project !== "crwn" || recipient) return;
    recipient = origin;
    observer.observe(document.getElementById("root"), {
      childList: true, subtree: true, attributes: true, attributeFilter: ["src", "srcset"],
    });
    document.addEventListener("load", checkCover, true);
    document.addEventListener("error", checkCover, true);
    checkCover();
  });
}

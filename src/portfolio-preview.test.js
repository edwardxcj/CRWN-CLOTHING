import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { installPortfolioPreview } from "./portfolio-preview";

const origin = "https://changjianxiong.com";
function embed(pathname = "/") {
  const parent = { postMessage: jest.fn() };
  const frame = Object.assign(new EventTarget(), {
    parent, document, location: { pathname, origin: "https://crownclothings.com" },
  });
  installPortfolioPreview(frame);
  function request(changes) {
    frame.dispatchEvent(Object.assign(new Event("message"), {
      origin, source: parent, data: { type: "portfolio-preview-request", project: "crwn" }, ...changes,
    }));
  }
  return { request, reply: parent.postMessage };
}

function imageLoaded(decode) {
  const image = screen.getByAltText("Cover");
  Object.defineProperties(image, {
    complete: { value: true }, naturalWidth: { value: 1024 }, decode: { value: decode },
  });
  return image;
}

const home = (
  <div id="root">
    <section className="home-hero">
      <img alt="Cover" src="/hero.webp" /><h1>AFTERHOURS.</h1>
    </section>
  </div>
);

test("the hero must finish decoding before the parent gets a ready signal", async () => {
  const { request, reply } = embed();
  render(home);
  request();
  let resolve;
  const decoded = new Promise(done => { resolve = done; });
  fireEvent.load(imageLoaded(() => decoded));
  expect(reply).not.toHaveBeenCalled();
  resolve();
  await waitFor(() => expect(reply).toHaveBeenCalledWith({
    type: "portfolio-preview-ready", project: "crwn", path: "/",
  }, origin));
});

test("a shop request waits for a product and its photo, not just a page load", async () => {
  const { request, reply } = embed("/shop");
  const { rerender } = render(<div id="root">Loading…</div>);
  request({ origin: "https://www.changjianxiong.com" });
  expect(reply).not.toHaveBeenCalled();
  rerender(
    <div id="root">
      <div className="shop-product-grid">
        <article className="product-card">
          <img alt="Cover" src="/product.webp" />
          <span className="product-card__name">Brown trench</span>
        </article>
      </div>
    </div>
  );
  fireEvent.load(imageLoaded(() => Promise.resolve()));
  await waitFor(() => expect(reply).toHaveBeenCalledWith({
    type: "portfolio-preview-ready", project: "crwn", path: "/shop",
  }, "https://www.changjianxiong.com"));
});

test("failed decoding reports an error even for a previously loaded image", async () => {
  const { request, reply } = embed();
  render(home);
  imageLoaded(() => Promise.reject(new Error("Invalid image")));
  request();
  await waitFor(() => expect(reply).toHaveBeenCalledWith({
    type: "portfolio-preview-error", project: "crwn", path: "/",
  }, origin));
});

test("only the direct portfolio parent can request the correct project", async () => {
  const { request, reply } = embed();
  render(home);
  const decode = jest.fn();
  imageLoaded(decode);
  request({ origin: origin + ".example" });
  request({ origin: "http://127.0.0.1:4321" });
  request({ source: {} });
  request({ data: { type: "portfolio-preview-request", project: "zeronet" } });
  request({ data: { type: "unexpected", project: "crwn" } });
  expect(decode).not.toHaveBeenCalled();
  request();
  await waitFor(() => expect(reply).toHaveBeenCalledTimes(1));
});

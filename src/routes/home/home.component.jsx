import { useContext } from "react";
import { Link } from "react-router-dom";

import ProductCard from "../../components/product-card/product-card.component";
import CatalogImage from "../../components/catalog-image/catalog-image.component";
import StoreIcon from "../../components/store-icon/store-icon";
import { CategoriesContext } from "../../contexts/categories.context";
import RecentlyViewed from "../../components/recently-viewed/recently-viewed.component";
import { catalogProducts } from "../../utils/catalog/catalog.utils";
import { catalogPhoto } from "../../utils/catalog/catalog-image";

import "./home.styles.scss";

const media = `${process.env.PUBLIC_URL}/media`;
const collections = [
  { slug: "womens", title: "Women", id: 26 },
  { slug: "mens", title: "Men", id: 31 },
  { slug: "jackets", title: "Layers", id: 22 },
  { slug: "sneakers", title: "Footwear", id: 10 },
  { slug: "hats", title: "Finishing touches", id: 1 },
];
const editIds = [22, 26, 27, 12];

const Home = () => {
  const { categoriesMap } = useContext(CategoriesContext);
  const products = catalogProducts(categoriesMap);
  const featured = editIds.flatMap((id) => {
    const product = products.find((item) => String(item.id) === String(id));
    return product ? [product] : [];
  });
  const layer = products.find((product) => String(product.id) === "22");

  return (
    <div className="store-home">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero__copy">
          <p className="eyebrow home-hero__eyebrow">The everyday edit / 01</p>
          <h1 id="home-title">New form.<br />Same you.</h1>
          <p className="home-hero__intro">Considered layers.<br />Everyday possibilities.<br />A wardrobe that feels like you.</p>
          <Link to="/shop" className="home-hero__action">Explore the new edit <StoreIcon name="diagonal" size={22} /></Link>
        </div>
        <div className="home-hero__visual">
          <img src={`${media}/everyday-edit.webp`} srcSet={`${media}/everyday-edit-small.webp 768w, ${media}/everyday-edit.webp 1536w`} sizes="(max-width: 700px) 100vw, 66vw" width="1536" height="1024" alt="Two people in earth-toned layers in a sunlit concrete courtyard" fetchpriority="high" />
          <div className="home-hero__frame"><span>CRWN / In good company</span><span>Collection / 01</span></div>
        </div>
      </section>
      <div className="home-manifesto"><span>Less overthinking. More you.</span><span>Layers · Knitwear · Footwear</span><a href="#collections">Explore your everyday ↘</a></div>

      {featured.length > 0 && <section className="container home-feature" aria-labelledby="featured-title">
        <div className="home-section-heading"><div><p className="eyebrow">The shortlist</p><h2 id="featured-title">Your next everyday.</h2></div><Link to="/shop" className="store-text-link">Shop the edit <StoreIcon name="diagonal" size={16} /></Link></div>
        <div className="home-feature__grid">{featured.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>}

      {layer && <section className="container home-editorial" aria-labelledby="layering-title">
        <Link className="home-editorial__image" to={`/shop/product/${layer.id}`} aria-label={`Explore ${layer.name}`}><CatalogImage photo={catalogPhoto(layer)} alt={`${layer.name}, styled for everyday layering`} sizes="(max-width: 700px) 43vw, 45vw" /></Link>
        <div className="home-editorial__copy"><p className="eyebrow">The art of layering</p><h2 id="layering-title">A little structure.<br />A lot of you.</h2><p>The pieces you reach for again and again. Discover layers with a life beyond one look.</p><Link className="store-text-link" to="/shop/jackets">Find your layer <StoreIcon name="diagonal" size={16} /></Link></div>
      </section>}

      <section className="container home-collections" id="collections" aria-labelledby="collections-title">
        <div className="home-section-heading"><div><p className="eyebrow">Find your own form</p><h2 id="collections-title">Explore the wardrobe.</h2></div><Link to="/shop" className="store-text-link">All pieces <StoreIcon name="diagonal" size={16} /></Link></div>
        <div className="home-collections__grid">{collections.map(({ slug, title, id }) => {
          const photoProduct = products.find((item) => String(item.id) === String(id)) || categoriesMap[slug]?.[0];
          return <Link to={`/shop/${slug}`} className="home-category" key={slug}>{photoProduct && <div className="home-category__image"><CatalogImage photo={catalogPhoto(photoProduct)} alt="" sizes="(max-width: 700px) 44vw, 18vw" /></div>}<span className="home-category__caption">{title}<StoreIcon name="diagonal" size={16} /></span></Link>;
        })}</div>
      </section>
      <div className="container"><RecentlyViewed products={products} /></div>
    </div>
  );
};

export default Home;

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
const editIds = [12, 22, 27, 26];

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
        <div className="home-hero__visual">
          <img src={`${media}/everyday-edit.webp`} srcSet={`${media}/everyday-edit-small.webp 768w, ${media}/everyday-edit.webp 1536w`} sizes="100vw" width="1536" height="1024" alt="Two people wearing layered citywear in a concrete courtyard" fetchpriority="high" />
        </div>
        <div className="home-hero__frame"><span>CRWN / Independent wardrobe</span><span>Collection 001 ↗</span></div>
        <div className="home-hero__copy">
          <h1 id="home-title">AFTER<span>HOURS.</span></h1>
          <div className="home-hero__bottom"><p className="home-hero__intro">For the days that turn into nights.<br />Your city. Your uniform.</p><Link to="/shop" className="store-button home-hero__action">Shop the collection <StoreIcon name="diagonal" size={22} /></Link></div>
        </div>
      </section>
      <div className="home-manifesto"><span>Off the clock. In your element.</span><span>Clothing / Footwear / Accessories</span><a href="#collections">Explore the wardrobe ↘</a></div>

      {featured.length > 0 && <section className="container home-feature" aria-labelledby="featured-title">
        <div className="home-section-heading"><div><p className="eyebrow">Selected by CRWN / 001</p><h2 id="featured-title">The daily rotation.</h2></div><Link to="/shop" className="store-text-link">All pieces <StoreIcon name="diagonal" size={16} /></Link></div>
        <div className="home-feature__grid">{featured.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>}

      {layer && <section className="container home-editorial" aria-labelledby="layering-title">
        <Link className="home-editorial__image" to={`/shop/product/${layer.id}`} aria-label={`Explore ${layer.name}`}><CatalogImage photo={catalogPhoto(layer)} alt={`${layer.name}, styled for everyday layering`} sizes="(max-width: 700px) 43vw, 45vw" /></Link>
        <div className="home-editorial__copy"><p className="eyebrow">Off duty / In good form</p><h2 id="layering-title">Your city.<br />Your uniform.</h2><p>Considered layers. Independent spirit. Pieces that move through your day, and stay out with you.</p><Link className="store-text-link" to="/shop/jackets">Find your layer <StoreIcon name="diagonal" size={16} /></Link></div>
      </section>}

      <section className="container home-collections" id="collections" aria-labelledby="collections-title">
        <div className="home-section-heading"><div><p className="eyebrow">Make it your own</p><h2 id="collections-title">Find your element.</h2></div><Link to="/shop" className="store-text-link">Explore all <StoreIcon name="diagonal" size={16} /></Link></div>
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

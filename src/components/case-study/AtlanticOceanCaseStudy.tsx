import Link from "next/link";
import type { ReactNode } from "react";
import { ZoomableImage } from "./ZoomableImage";
import s from "./RedFoxCaseStudy.module.css";

function Chapter({ title, children }: { title: string; children: ReactNode }) {
  return <section className={s.chapter}><header><h2>{title}</h2></header>{children}</section>;
}

function Visual({ src, alt, caption, width = 968, height = 560 }: { src: string; alt: string; caption?: string; width?: number; height?: number }) {
  return <figure className={s.evidence}><ZoomableImage src={src} alt={alt} width={width} height={height} sizes="(max-width: 600px) calc(100vw - 40px), 560px" />{caption && <figcaption>{caption}</figcaption>}</figure>;
}

export function AtlanticOceanCaseStudy() {
  return <article className={s.page}>
    <header className={s.intro} id="top"><p className={s.eyebrow}>Atlantic Basket · E-commerce</p><h1>Designing a scalable commerce experience across web and mobile.</h1><div className={s.metadata}>Product Designer · 2025</div></header>
    <Chapter title="Business & product context">
      <p>Atlantic Basket was Growve&apos;s move into a customer-facing e-commerce experience, building on the fulfilment and logistics capabilities established through its internal systems.</p>
      <p>The product was designed for customers looking to purchase a broad range of imported products. That meant supporting a diverse catalogue while keeping it straightforward to browse, evaluate and purchase from.</p>
      <p><strong>Responsive Web · Mobile Web · Mobile App</strong></p>
      <dl className={s.record}><div><dt>Role</dt><dd>Product Designer</dd></div><div><dt>Team</dt><dd>Solo Designer</dd></div><div><dt>Status</dt><dd>UAT / Internal Testing</dd></div></dl>
    </Chapter>
    <figure className={s.productImage}><ZoomableImage src="/images/projects/banners/atlantic-ocean.png" alt="Atlantic Basket e-commerce experience overview." width={968} height={560} sizes="(max-width: 600px) calc(100vw - 40px), 560px" preload /></figure>
    <Chapter title="Designing for scale without adding complexity">
      <p>Atlantic Basket needed to support a significantly broader catalogue than a typical single-category commerce experience. Users could move between categories with very different product types, attributes and purchasing considerations.</p>
      <p><strong>How might we create a consistent shopping experience across a large and diverse catalogue without making discovery, comparison and purchasing feel complicated?</strong></p>
      <p><strong>Scale</strong> — Products, variants and attributes needed to coexist within one experience.</p><p><strong>Discovery</strong> — Users needed clear paths from high-level categories to relevant products.</p><p><strong>Information density</strong> — Pricing, discounts, ratings, specifications, availability and delivery all compete for attention.</p><p><strong>Cross-platform consistency</strong> — The same product model needed to translate across web and mobile without forcing identical layouts onto different interaction environments.</p>
    </Chapter>
    <Chapter title="A shared foundation for three experiences">
      <p>Before expanding into individual shopping flows, the interface needed a consistent visual and interaction language across responsive web, mobile web and the dedicated mobile application.</p>
      <p>The foundation established rules for <strong>typography, colour, spacing, grid, buttons, forms, cards, product information, badges, ratings, navigation, icons and states</strong>.</p>
      <p>The intention was not to make every platform identical. The same principles carried across each experience while patterns adapted to available space, input method and technical constraints. This made the products feel like one ecosystem without forcing the same interface onto every screen size.</p>
    </Chapter>
    <Chapter title="Structuring a catalogue built to grow">
      <p>With categories ranging from electronics and computers to automotive, pets, baby and industrial products, the information architecture needed to support breadth without exposing users to unnecessary complexity.</p><p>The experience was structured around a clear progression:</p><p className={s.scan}><strong>Category → Subcategory → Product Listing → Product Detail</strong></p><p>Category navigation, landing pages, trending categories, product listings and related-product recommendations created multiple entry points into that hierarchy. The goal was to make the catalogue feel broad without making it feel difficult to navigate.</p>
      <Visual src="/images/projects/Atlantic thumbnail.png" alt="Atlantic Basket product and category interface collection." caption="A broad catalogue organised into focused discovery and shopping moments." width={4096} height={3072} />
    </Chapter>
    <Chapter title="Designing for comparison at different screen sizes">
      <p>The category and listing experience follows the same information hierarchy across web and mobile, but the interface is intentionally different between platforms.</p><p>The larger viewport allows promotional content, category navigation, filters, product grids, pricing and ratings to remain visible for efficient scanning. On mobile, the same hierarchy is compressed into focused discovery, mobile search, two-column grids, condensed cards and touch-oriented controls.</p><p><strong>Same information hierarchy, adapted interaction model.</strong></p>
    </Chapter>
    <Chapter title="From discovery to decision">
      <p>Once a product is selected, the experience shifts from helping users discover products to helping them evaluate one. The product detail experience progressively reveals the information needed to make a purchase decision.</p><p><strong>Web</strong> brings together imagery, title, ratings, pricing, discounts, availability, variants, delivery, specifications, description, recommendations, reviews and FAQs within a longer information-rich page.</p><p><strong>Mobile</strong> prioritises product identity, imagery, rating, price, availability, variants, delivery and purchase action in the initial flow, with secondary information introduced progressively. A persistent bottom purchase action keeps the primary conversion point accessible.</p>
      <Visual src="/images/projects/Atlantic ocean.png" alt="Atlantic Basket product detail experience." caption="Product information organised to support evaluation and purchase." />
    </Chapter>
    <Chapter title="Designing beyond individual screens">
      <p>The design system was treated as the foundation for the product rather than a collection of visual assets. It established reusable foundations and components for typography, colour, spacing, grid, radius, icons, buttons, inputs, product cards, navigation, filters, badges, ratings and promotional components.</p><p>Commerce patterns such as pricing, discounts, availability, delivery, variants, reviews, recommendations and cart states could then remain consistent while still giving each platform enough flexibility to implement them appropriately.</p>
    </Chapter>
    <Chapter title="States, usability & key decisions">
      <p>A commerce experience needs to communicate more than the ideal purchase path. Loading, empty, error, disabled, selected, out-of-stock, availability, validation, quantity, add-to-cart and checkout states were treated as part of the component system.</p><p>The experience also prioritised clear hierarchy, readable typography, appropriate contrast, touch-friendly controls, predictable navigation, visible primary actions and clear status communication.</p><p><strong>One product language across platforms.</strong> Web and mobile share principles while patterns adapt to their environments.</p><p><strong>Structure the catalogue before adding complexity.</strong> Clear paths keep scale from becoming navigation complexity.</p><p><strong>Prioritise information that supports decisions.</strong> Pricing, availability, ratings, variants and delivery receive clear hierarchy.</p><p><strong>Adapt instead of simply resizing.</strong> Mobile reorganises layouts and interactions around its own constraints.</p>
    </Chapter>
    <Chapter title="A scalable foundation for Atlantic Basket">
      <p>The project established a structured commerce experience across responsive web and mobile, bringing a broad catalogue into a consistent product language while allowing each platform to behave according to its own interaction model.</p><p>The resulting system brought together product discovery, comparison and purchase within a common framework that could accommodate new categories and product experiences as the platform evolved.</p><p>The interface progressed to <strong>UAT and was internally tested</strong>.</p><p><strong>Responsive Web · Mobile Web · Mobile App · Shared Design Foundation · UAT</strong></p>
    </Chapter>
    <figure className={s.productImage}><ZoomableImage src="/images/projects/banners/atlantic-ocean.png" alt="Atlantic Basket final product showcase." width={968} height={560} sizes="(max-width: 600px) calc(100vw - 40px), 560px" /></figure>
    <div className={s.end}><Link href="/work">← All work</Link><a href="#top">Back to top ↑</a></div>
  </article>;
}

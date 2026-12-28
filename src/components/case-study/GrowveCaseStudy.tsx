import Link from "next/link";
import type { ReactNode } from "react";
import { ZoomableImage } from "./ZoomableImage";
import s from "./GrowveCaseStudy.module.css";

function ProductVisual({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  return <figure className={s.productImage}>
    <ZoomableImage src={src} alt={alt} width={width} height={height} sizes="(max-width: 600px) calc(100vw - 40px), 560px" />
  </figure>;
}

function Chapter({ id, number, title, children, className = "" }: { id: string; number: string; title: string; children: ReactNode; className?: string }) {
  return <section id={id} className={`${s.chapter} ${className}`}>
    <header className={s.chapterHeader}><p className={s.sectionEyebrow}>{number}</p><h2>{title}</h2></header>
    <div className={s.body}>{children}</div>
  </section>;
}

export function GrowveCaseStudy() {
  return <article className={s.page}>
    <header className={s.intro} id="top">
      <p className={s.eyebrow}>GROWVE CRM</p>
      <h1>Redesigning an internal CRM around the way orders actually move.</h1>
      <div className={s.introCopy}>
        <p>Growve is a dropshipping company that manages a large volume of orders across different fulfilment workflows.</p>
        <p>The company already had a CRM, but as the business grew, the system started becoming harder to operate at scale. Different types of orders followed different paths, and the existing workflows were no longer keeping up with the volume and complexity of the operation.</p>
        <p>The challenge was bigger than redesigning a few screens. We needed to understand how the warehouse team actually worked with orders and then build the CRM around those workflows.</p>
      </div>
    </header>

    <Chapter id="The problem" number="01" title="The problem">
      <p>The existing CRM had been built for a smaller operation.</p>
      <p>As Growve grew, the number of orders and the number of situations the warehouse team had to handle grew with it. An order could follow different paths depending on where it was in the fulfilment process, whether it was domestic or international, whether it had been cancelled, and what needed to happen next.</p>
      <p>The problem wasn't simply that the interface needed a visual refresh.</p>
      <p className={s.statement}>The system needed to handle a much more complex operation without making the people running it do more work.</p>
      <p>Before touching the UI, we needed to understand what was actually happening behind the screens.</p>
    </Chapter>

    <Chapter id="Understanding the existing CRM" number="02" title="Understanding the existing CRM">
      <p>The first step was to sit with the people who used the system every day.</p>
      <p>I worked with the warehouse team and stakeholders to go through the existing order flows. We walked through how an order moved from one stage to another, what information the team needed at each point, and where they were running into problems.</p>
      <p>This was important because the CRM could look straightforward when viewed screen by screen. Once we followed an actual order through the operation, the complexity became much clearer.</p>
      <p>We started documenting the different journeys and the problems within them.</p>
      <p>That gave us a much better starting point for the redesign.</p>
    </Chapter>

    <Chapter id="From one CRM to multiple order journeys" number="03" title="From one CRM to multiple order journeys" className={s.journeys}>
      <p>One of the biggest things we understood during this process was that there wasn't really one single “order flow”.</p>
      <p>Different orders had different requirements.</p>
      <p>These weren't edge cases that could simply be hidden somewhere in the interface. They were part of the everyday operation.</p>
      <ProductVisual
        src="/images/projects/automation-suite/Order journey map.png"
        alt="Growve order journey map showing distinct fulfilment paths branching from the overall order process."
        width={3550}
        height={1476}
      />
    </Chapter>

    <Chapter id="Planning the redesign" number="04" title="Planning the redesign">
      <p>Once the journeys and requirements were clearer, we started working through the redesign flow by flow.</p>
      <p>There was one constraint we had to keep in mind from the beginning: <strong>the project had an 8-month delivery timeline.</strong></p>
      <p>That meant we couldn't design the entire product first and hand everything over to development at the end.</p>
      <p>The design process had to move alongside development.</p>
      <p>After discussions with the development team and stakeholders, we decided to work with an <strong>Agile approach</strong>.</p>
      <p>The product was designed iteratively, with regular reviews of the flows as they progressed.</p>
      <p>This allowed us to make decisions early, catch issues before development went too far and keep the design moving towards the actual needs of the operation.</p>
    </Chapter>

    <Chapter id="Designing around the order" number="05" title="Designing around the order">
      <p>Once we understood the different journeys, the focus shifted from individual screens to the <strong>state of an order</strong>.</p>
      <p>At any point, the important question was:</p>
      <p className={s.statement}>What state is this order in, and what does the team need to do next?</p>
      <p>This became an important principle across the CRM.</p>
      <p>Instead of making users figure out the next step from a collection of information, the interface needed to make the current state and available action much clearer.</p>
      <p>This approach helped us structure the different workflows without making each one feel completely different.</p>
      <ProductVisual
        src="/images/projects/automation-suite/Order states.png"
        alt="Growve order state diagram showing order fulfilment stages and the actions connected to each state."
        width={2160}
        height={1380}
      />
    </Chapter>

    <Chapter id="Reassigning cancelled orders" number="06" title="Reassigning cancelled orders" className={s.reassign}>
      <p>One of the more challenging parts of the CRM was handling <strong>cancelled orders</strong>.</p>
      <p>When an order was cancelled, the inventory would typically either be refunded or moved into <strong>MFN collection</strong> for physical storage. As we worked through this flow with the team, I noticed an opportunity to reduce the amount of inventory sitting in storage.</p>
      <h3>The opportunity</h3>
      <p>Instead of treating a cancelled order as the end of its fulfilment journey, I proposed that we explore <strong>reassigning the available inventory to a new order request for the same product</strong>.</p>
      <p>The idea was simple: if there was already another order waiting for the same item, could we use the available inventory instead of sending it into storage first?</p>
      <p>We worked through the idea with the team and stakeholders, considering the different fulfilment scenarios and operational constraints.</p>
      <p>This could help us:</p>
      <div className={s.journeyGrid}>
        <section><h3>Get products to customers faster</h3><p>Available inventory could move directly towards an existing order instead of going through an additional storage step.</p></section>
        <section><h3>Reduce unnecessary MFN storage</h3><p>Inventory that could immediately fulfil another order wouldn't need to be moved into physical storage and processed again later.</p></section>
        <section><h3>Keep inventory moving</h3><p>Reducing the time products spend sitting idle in the warehouse could help minimise unnecessary handling and the risk of inventory becoming outdated, damaged, or harder to sell.</p></section>
      </div>
      <h3>Designing the reassignment flow</h3>
      <p>The challenge was then turning this idea into a workflow that made sense for the warehouse team.</p>
      <p>The interface needed to make it clear:</p>
      <ul>
        <li>Which cancelled order was being reassigned</li>
        <li>Which product was available</li>
        <li>Which new order could use that inventory</li>
        <li>Where the order was being moved</li>
        <li>What would happen after reassignment</li>
      </ul>
      <p>Rather than treating reassignment as an isolated action, we designed it as part of the larger order journey.</p>
      <h3>Different fulfilment scenarios</h3>
      <p>The flow also had to account for the different ways orders moved through the operation.</p>
      <div className={s.journeyGrid}>
        <section><h3>Domestic</h3><p>When a domestic order was cancelled after reaching the Indian hub, the available inventory could potentially be reassigned to another order instead of being moved directly into MFN storage.</p></section>
        <section><h3>International</h3><p>International orders followed a different workflow. Orders that had not yet been shipped to India were processed by the US team, with a PO created as part of the process.</p></section>
        <section><h3>MPN Collection</h3><p>When inventory couldn't be reassigned, the product could move into MPN collection so the warehouse team could determine whether it was still available in sellable condition.</p></section>
      </div>
      <h3>The outcome</h3>
      <p>The result was a workflow that treated <strong>cancellation as a transition rather than an endpoint</strong>.</p>
      <p>By exploring reassignment as an alternative to immediate storage, we were able to design a flow that could reduce unnecessary handling, shorten the path to fulfilment, and keep available inventory moving through the operation.</p>
      <ProductVisual
        src="/images/projects/Growve CRM Internal/Reassignmentt best quality.gif"
        alt="Growve CRM order reassignment view showing an order list and reassignment controls."
        width={334}
        height={188}
      />
    </Chapter>

    <Chapter id="Building a consistent system" number="07" title="Building a consistent system">
      <p>As more flows were designed, another problem became obvious.</p>
      <p>If every workflow was designed independently, the CRM would slowly become a collection of different interfaces.</p>
      <p>So alongside the product screens, I worked on a reusable design system for the product.</p>
      <p>The focus wasn't on creating a huge system from day one.</p>
      <p>It was about creating the patterns we actually needed — components, states, typography, spacing and interactions that could be reused across the CRM.</p>
      <p>This made the interface more consistent and also made it easier to move quickly as new flows were designed.</p>
      <ProductVisual
        src="/images/projects/Growve CRM Internal/Design System.png"
        alt="Growve CRM design system showing typography, color palettes and reusable components."
        width={1399}
        height={806}
      />
    </Chapter>

    <Chapter id="Designing with development" number="08" title="Designing with development">
      <p>The design process didn't happen separately from development.</p>
      <p>Because the project was being delivered iteratively, design and development had to move together.</p>
      <p>Flows were reviewed with the development team and stakeholders as they progressed. Decisions were discussed early, changes were made while the work was still flexible, and the next flows were designed based on what we had already learned.</p>
      <p>This also meant that some design decisions were shaped by technical constraints.</p>
      <p>Instead of treating those constraints as something that came at the end of the design process, they became part of the conversation from the beginning.</p>
    </Chapter>

    <Chapter id="The result" number="09" title="The result">
      <p>The redesign gave Growve a CRM that was structured around its actual order operation rather than the limitations of the previous system.</p>
      <p>The biggest improvement was not a single screen or feature.</p>
      <p>It was the way the product was organised around <strong>order journeys, states and actions</strong>.</p>
      <p>The different fulfilment scenarios could be handled through clearer workflows, while reusable patterns kept the overall product consistent as more areas were added.</p>
      <p>The redesign was also intended to reduce the amount of time spent processing orders and make the operation easier to manage as order volume continued to grow.</p>
      <h3 className={s.subheading}>Impact</h3>
      <div className={s.estimates}>
        <p><strong>~25% faster</strong><span>Estimated reduction in time spent on common order-processing workflows.</span></p>
        <p><strong>~20% fewer steps</strong><span>Estimated reduction in unnecessary actions across high-frequency flows.</span></p>
        <p><strong>Lower manual effort</strong><span>Simpler reassignment and exception-handling workflows.</span></p>
      </div>
    </Chapter>

    <Chapter id="What I learned" number="10" title="What I learned">
      <div className={s.learned}><h3>Start with the operation, not the interface.</h3><p>The most useful part of this project happened before I started designing screens. Sitting with the warehouse team and following real orders made it clear that many of the problems were workflow problems first and UI problems second.</p></div>
      <div className={s.learned}><h3>Design around decisions.</h3><p>The CRM became easier to structure once we started thinking about the state of an order and what needed to happen next, instead of treating every screen as a separate problem.</p></div>
      <div className={s.learned}><h3>Design and development should move together.</h3><p>With an 8-month timeline, waiting until the end to involve development would have created unnecessary rework. Designing, reviewing and adjusting together made the process much more practical.</p></div>
    </Chapter>

    <div className={s.end}><Link href="/work">← All work</Link><a href="#top">Back to top ↑</a></div>
  </article>;
}

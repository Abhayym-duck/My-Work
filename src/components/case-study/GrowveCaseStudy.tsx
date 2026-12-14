import Link from "next/link";
import type { ReactNode } from "react";
import s from "./GrowveCaseStudy.module.css";

function VisualSpace({ title, description, featured = false }: { title: string; description: string; featured?: boolean }) {
  return <figure className={`${s.visual} ${featured ? s.visualFeatured : ""}`}>
    <div className={s.visualSurface} aria-hidden="true"><span>{title}</span></div>
    <figcaption>{description}</figcaption>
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
      <dl className={s.record}>
        <div><dt>My role</dt><dd>Product / UI/UX Designer</dd></div>
        <div><dt>Duration</dt><dd>8 months</dd></div>
        <div><dt>Team</dt><dd>Design, Development, Warehouse &amp; Stakeholders</dd></div>
        <div><dt>Product</dt><dd>Growve CRM</dd></div>
      </dl>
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
      <VisualSpace title="Existing order workflow" description="A simplified version of the existing order journey, with the major stages and problem areas highlighted." />
    </Chapter>

    <Chapter id="From one CRM to multiple order journeys" number="03" title="From one CRM to multiple order journeys" className={s.journeys}>
      <p>One of the biggest things we understood during this process was that there wasn't really one single “order flow”.</p>
      <p>Different orders had different requirements.</p>
      <p>These weren't edge cases that could simply be hidden somewhere in the interface. They were part of the everyday operation.</p>
      <VisualSpace title="Order journey map" description="Domestic, International and MPN Collection as three separate journeys branching from the overall order fulfilment process." featured />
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
      <VisualSpace title="Order states" description="A simple state-based diagram showing how an order moves through different states and how each state leads to the next action." />
    </Chapter>

    <Chapter id="Reassigning an order" number="06" title="Reassigning an order" className={s.reassign}>
      <p>Reassignment was another important part of the CRM.</p>
      <p>When an order needed to be moved to another person, team or workflow, the action needed to be clear without making the user lose context about the order they were working on.</p>
      <p>The redesign focused on keeping the important order information visible while making the reassignment action easier to understand.</p>
      <div className={s.journeyGrid}>
        <section><h3>Domestic</h3><p>When a domestic order was already on its way to the Indian hub and got cancelled, the warehouse team needed a clear way to handle what happened next.</p></section>
        <section><h3>International</h3><p>International orders followed a different path. Orders that had not yet been shipped to India were processed by the US team, with a PO created as part of the process.</p></section>
        <section><h3>MPN Collection</h3><p>Cancelled orders could also require the team to check whether the product was still available in sellable condition in the warehouse.</p></section>
      </div>
      <p>The goal was simple:</p>
      <p className={s.statement}>Make it clear what is being reassigned, where it is going, and what happens after the action.</p>
      <p>Rather than treating reassignment as an isolated action, we designed it as part of the larger order journey.</p>
      <VisualSpace title="Reassign order" description="The redesigned reassignment flow. Ideally show the order context, the reassignment action and the resulting state. If possible, include a before/after comparison." featured />
    </Chapter>

    <Chapter id="Building a consistent system" number="07" title="Building a consistent system">
      <p>As more flows were designed, another problem became obvious.</p>
      <p>If every workflow was designed independently, the CRM would slowly become a collection of different interfaces.</p>
      <p>So alongside the product screens, I worked on a reusable design system for the product.</p>
      <p>The focus wasn't on creating a huge system from day one.</p>
      <p>It was about creating the patterns we actually needed — components, states, typography, spacing and interactions that could be reused across the CRM.</p>
      <p>This made the interface more consistent and also made it easier to move quickly as new flows were designed.</p>
      <VisualSpace title="Design system" description="A clean overview of the core components and patterns used across the CRM." />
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
      <p>Because this was an internal operational product, the metrics that matter most are closely tied to efficiency.</p>
      <p>The key metrics to track after launch would be:</p>
      <div className={s.metrics}>
        <p><strong>Order processing time</strong><span>Time taken to complete a standard order workflow.</span></p>
        <p><strong>Reassignment time</strong><span>Time taken to identify and reassign an order.</span></p>
        <p><strong>Manual steps per order</strong><span>Number of actions required to complete common fulfilment journeys.</span></p>
        <p><strong>Exception resolution time</strong><span>Time taken to resolve cancelled or exceptional orders.</span></p>
        <p><strong>Orders processed per operator</strong><span>A useful measure of whether the redesigned workflows actually helped the team handle more volume.</span></p>
      </div>
      <p>For the portfolio, do not present invented numbers as measured company results. If numerical impact is needed, label any figures clearly as <strong>estimated impact</strong> rather than claiming they were formally measured.</p>
      <p>A reasonable portfolio estimate could be presented as:</p>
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

    <footer className={s.closing}><p>FINAL PAGE / CLOSING</p><h2>A CRM redesign built around the people who actually run the operation.</h2></footer>
    <div className={s.end}><Link href="/work">← All work</Link><a href="#top">Back to top ↑</a></div>
  </article>;
}

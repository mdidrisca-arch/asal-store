import InfoPage from "@/components/InfoPage";
import { site } from "@/lib/site";

export const metadata = { title: "Privacy policy" };

// TEMPLATE: review with a professional before launch so it matches how you really handle data.
export default function Privacy() {
  return (
    <InfoPage eyebrow="Legal" title="Privacy policy" intro="Last updated: December 2026">
      <p>This policy explains what information ASAL collects when you visit or buy from our store, and how we use it. We follow Canada's Personal Information Protection and Electronic Documents Act (PIPEDA).</p>
      <h2>What we collect</h2>
      <ul>
        <li>Order details: name, email, phone, shipping and billing address, and what you bought.</li>
        <li>Payment details are collected and processed by Stripe. We never see or store your full card number.</li>
        <li>Your cart and wishlist are saved in your own browser.</li>
        <li>If you join our list, your email address.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To process, ship and support your orders.</li>
        <li>To send order emails and, if you opt in, news and offers. You can unsubscribe anytime.</li>
        <li>To prevent fraud and meet legal and tax obligations.</li>
      </ul>
      <h2>Who we share it with</h2>
      <p>Only the services we need to run the store: our payment processor (Stripe), shipping carriers and our website host. We never sell your information.</p>
      <h2>Your rights</h2>
      <p>You can ask to see, correct or delete your information at any time by emailing {site.email}.</p>
    </InfoPage>
  );
}

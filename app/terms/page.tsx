import InfoPage from "@/components/InfoPage";
import { site } from "@/lib/site";

export const metadata = { title: "Terms of service" };

// TEMPLATE: review with a professional before launch.
export default function Terms() {
  return (
    <InfoPage eyebrow="Legal" title="Terms of service" intro="Last updated: December 2026">
      <p>By using this website or placing an order, you agree to these terms.</p>
      <h2>Orders and pricing</h2>
      <p>All prices are in Canadian dollars. Taxes and shipping are shown at checkout. We may cancel an order if an item is out of stock or a price was listed in error, and we'll refund you in full.</p>
      <h2>Payment</h2>
      <p>Payments are processed securely by Stripe. Your order is confirmed once payment is approved.</p>
      <h2>Shipping, returns and refunds</h2>
      <p>See our Shipping & returns page for delivery times and our {site.returnDays}-day return policy.</p>
      <h2>Contact</h2>
      <p>Questions about these terms? Email {site.email}.</p>
    </InfoPage>
  );
}

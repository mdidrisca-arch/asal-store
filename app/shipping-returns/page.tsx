import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { money, site } from "@/lib/site";

export const metadata = { title: "Shipping & returns" };

export default function Shipping() {
  return (
    <InfoPage eyebrow="Help" title="Shipping & returns">
      <h2>Shipping</h2>
      <div className="not-prose overflow-x-auto my-4">
        <table className="w-full text-left border border-line rounded-xl overflow-hidden">
          <thead className="bg-sand"><tr><th className="p-3">Method</th><th className="p-3">Time</th><th className="p-3">Cost</th></tr></thead>
          <tbody className="divide-y divide-line bg-white">
            <tr><td className="p-3">Standard</td><td className="p-3">3 to 7 business days</td><td className="p-3">{money(site.standardShipping)}, free over {money(site.freeShippingOver)}</td></tr>
            <tr><td className="p-3">Express</td><td className="p-3">1 to 3 business days</td><td className="p-3">{money(site.expressShipping)}</td></tr>
          </tbody>
        </table>
      </div>
      <p>Orders are packed and shipped within 1 to 2 business days from {site.location}. You'll get a tracking link by email as soon as your parcel leaves.</p>
      <h2>Returns</h2>
      <ul>
        <li>Return unworn items with tags attached within {site.returnDays} days of delivery.</li>
        <li>Email us your order number at {site.email} and we'll send return instructions.</li>
        <li>Refunds go back to your original card within 5 to 10 business days after we receive the item.</li>
        <li>Sale items can be exchanged but not refunded.</li>
      </ul>
      <h2>Exchanges</h2>
      <p>Need a different size? <Link href="/contact">Contact us</Link> and we'll hold your new size while your return is on its way.</p>
    </InfoPage>
  );
}

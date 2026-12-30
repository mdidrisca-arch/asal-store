import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { money, site } from "@/lib/site";

export const metadata = { title: "FAQ" };

const faqs: [string, React.ReactNode][] = [
  ["Which payment methods do you accept?", "Visa, Mastercard, American Express, Discover, Apple Pay and Google Pay. All payments go through Stripe, a secure payment processor. We never see or store your full card number."],
  ["Is it safe to pay on your site?", "Yes. Checkout happens on Stripe's secure, encrypted payment page, and your bank may ask you to confirm the payment (3D Secure) for extra protection."],
  ["How much is shipping?", `Standard shipping is ${money(site.standardShipping)} and free on orders over ${money(site.freeShippingOver)}. Express shipping is ${money(site.expressShipping)}.`],
  ["How long will delivery take?", "Orders ship within 1 to 2 business days. Standard delivery then takes 3 to 7 business days and express takes 1 to 3."],
  ["Do you ship outside Canada?", "We ship to Canada and the United States. More countries are coming soon."],
  ["Can I return or exchange something?", <>Yes, within {site.returnDays} days of delivery, as long as items are unworn with tags attached. See <Link href="/shipping-returns">Shipping & returns</Link>.</>],
  ["How do I use a discount code?", "Enter your code on the secure checkout page, in the field labelled “Add promotion code.”"],
  ["How do I know which size to choose?", <>Check our <Link href="/size-guide">size guide</Link>. If you're between sizes, we suggest sizing up for a relaxed fit.</>],
  ["How do I track my order?", <>Every order gets an order number like ASAL-7K3F9Q. Enter it with your email on the <Link href="/track">Track your order</Link> page, or sign in to <Link href="/account">your account</Link> to see all your orders.</>],
  ["Will I get an order confirmation?", "Yes. You'll get an emailed receipt right after you pay, and another email with tracking when your order ships."],
];

export default function FAQ() {
  return (
    <InfoPage eyebrow="Help" title="Frequently asked questions">
      <div className="not-prose divide-y divide-line border-y border-line">
        {faqs.map(([q, a]) => (
          <details key={q} className="group py-5">
            <summary className="cursor-pointer list-none flex justify-between gap-4 font-medium text-lg">
              {q}<span aria-hidden="true" className="group-open:rotate-45 transition-transform text-2xl leading-none">+</span>
            </summary>
            <div className="pt-3 text-muted leading-relaxed">{a}</div>
          </details>
        ))}
      </div>
      <p className="mt-8">Still need help? <Link href="/contact">Contact us</Link>.</p>
    </InfoPage>
  );
}

import InfoPage from "@/components/InfoPage";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata = { title: "Contact us" };

export default function Contact() {
  return (
    <InfoPage eyebrow="We're here to help" title="Contact us" intro={`Questions about an order, sizing or a return? Send us a message and we'll reply within one business day. You can also email ${site.email}.`}>
      <ContactForm />
    </InfoPage>
  );
}

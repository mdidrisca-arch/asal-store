import Image from "next/image";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { categories } from "@/lib/products";

export const metadata = { title: "Our story" };

export default function About() {
  return (
    <InfoPage eyebrow="Our story" title="Original by name, honest by nature." intro="Asal means “original” or “genuine.” That word is the whole idea behind the brand.">
      <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-sand my-8">
        <Image src={categories[2].image} alt="Coats hanging in the ASAL studio" fill sizes="768px" className="object-cover" />
      </div>
      <h2>Why ASAL</h2>
      <p>We started ASAL because we wanted clothes that feel like ours: simple, well made, and in colours that never go out of date. Not fast fashion, not a trend that is gone in a month.</p>
      <h2>How we make it</h2>
      <ul>
        <li>Small runs, so nothing goes to waste.</li>
        <li>Natural and long-lasting fabrics: cotton, linen, wool blends.</li>
        <li>A palette taken from earth, sand and stone, so every piece works with the rest.</li>
      </ul>
      <h2>Where we are</h2>
      <p>ASAL is based in London, Ontario, and ships across Canada and the United States.</p>
      <p><Link href="/shop">Shop the collection</Link></p>
    </InfoPage>
  );
}

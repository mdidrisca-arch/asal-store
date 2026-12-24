import InfoPage from "@/components/InfoPage";

export const metadata = { title: "Size guide" };

const rows = [
  ["XS", "81–86", "66–71", "86–91"],
  ["S", "86–94", "71–79", "91–99"],
  ["M", "94–102", "79–86", "99–107"],
  ["L", "102–109", "86–94", "107–114"],
  ["XL", "109–117", "94–102", "114–122"],
  ["XXL", "117–125", "102–110", "122–130"],
];

export default function SizeGuide() {
  return (
    <InfoPage eyebrow="Help" title="Size guide" intro="Body measurements in centimetres. If you're between sizes, size up for a relaxed fit or down for a closer fit.">
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-left border border-line">
          <thead className="bg-sand"><tr><th className="p-3">Size</th><th className="p-3">Chest</th><th className="p-3">Waist</th><th className="p-3">Hips</th></tr></thead>
          <tbody className="divide-y divide-line bg-white">
            {rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`p-3 ${i === 0 ? "font-medium" : ""}`}>{c}</td>)}</tr>)}
          </tbody>
        </table>
      </div>
      <h2>How to measure</h2>
      <ul>
        <li><strong>Chest:</strong> around the fullest part, under the arms.</li>
        <li><strong>Waist:</strong> around your natural waistline.</li>
        <li><strong>Hips:</strong> around the fullest part of your hips.</li>
      </ul>
    </InfoPage>
  );
}

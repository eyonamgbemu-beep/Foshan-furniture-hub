import { CATALOG } from "../data/catalog"

export default function SmartHomesPage() {
  const smartItems = CATALOG.filter((item) => item.group === "smart-furniture");
  const packageItems = CATALOG.filter((item) => item.group === "container-packages");

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-semibold">Smart Homes &amp; Furniture Catalog</h1>
      <p className="mt-2 text-sm text-neutral-600">
        {smartItems.length} smart items · {packageItems.length} container package items
      </p>
      <ul className="mt-6 grid gap-2 sm:grid-cols-2">
        {CATALOG.map((item) => (
          <li key={item.id} className="rounded border p-3 text-sm">
            <strong>{item.name}</strong> — {item.category}
          </li>
        ))}
      </ul>
    </main>
  );
}


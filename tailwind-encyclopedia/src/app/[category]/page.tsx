import DemoComponent from "@/components/demo-component";
import { tailwindData, Category } from "@/lib/tailwind-data";
import { notFound } from "next/navigation";

// Generate static pages for each category
export async function generateStaticParams() {
  const paths: { category: string }[] = [];

  const addPaths = (categories: Category[]) => {
    for (const category of categories) {
      paths.push({
        category: category.name.toLowerCase().replace(/\s+/g, "-"),
      });
      if (category.subCategories) {
        addPaths(category.subCategories);
      }
    }
  };

  addPaths(tailwindData);
  return paths;
}

function findCategory(slug: string): Category | undefined {
  const find = (categories: Category[]): Category | undefined => {
    for (const category of categories) {
      if (category.name.toLowerCase().replace(/\s+/g, "-") === slug) {
        return category;
      }
      if (category.subCategories) {
        const sub = find(category.subCategories);
        if (sub) return sub;
      }
    }
  };
  return find(tailwindData);
}

export default function CategoryPage({
  params,
}: {
  params: { category: string };
}) {
  const category = findCategory(params.category);

  if (!category) {
    notFound();
  }

  const createSlug = (text: string) =>
    text.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-3xl font-bold">{category.name}</h1>
        <p className="text-lg text-gray-500 mt-2">
          Utilities for {category.name.toLowerCase()}.
        </p>
      </header>

      {category.properties.map((property) => (
        <section key={property.title} id={createSlug(property.title)}>
          <h2 className="text-2xl font-semibold">{property.title}</h2>
          <p className="text-gray-600 mt-1">{property.description}</p>
          <DemoComponent property={property} />
        </section>
      ))}
    </div>
  );
}

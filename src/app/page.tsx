import Link from "next/link";
import { asc } from "drizzle-orm";
import { db } from "@/db/client";
import { showcaseApps } from "@/db/schema";
import { ShowcaseCard } from "@/components/showcase-card";

type Query = { service?: string | string[] };

export default async function Home({ searchParams }: { searchParams: Promise<Query> }) {
  const [apps, query] = await Promise.all([
    db.select().from(showcaseApps).orderBy(asc(showcaseApps.sortOrder)),
    searchParams,
  ]);
  const service = Array.isArray(query.service) ? query.service[0] : query.service;
  const services = [...new Set(apps.flatMap((app) => app.services).filter(Boolean))].sort();
  const results = service ? apps.filter((app) => app.services.includes(service)) : apps;

  if (!apps.length) {
    return <p className="text-muted">No apps have been published yet.</p>;
  }

  return (
    <>
      <nav
        aria-label="Filter by Neon service"
        className="mb-6 flex flex-wrap items-center gap-x-4 border-b border-line sm:mb-8 sm:gap-x-7"
      >
        {["", ...services].map((name) => (
          <Link
            key={name}
            href={name ? { pathname: "/", query: { service: name } } : "/"}
            aria-current={name === (service ?? "") ? "page" : undefined}
            className="filter-link"
          >
            {name || "All apps"}
          </Link>
        ))}
        <p role="status" className="ml-auto py-2 font-mono text-sm text-muted">
          {results.length} {results.length === 1 ? "app" : "apps"}
        </p>
      </nav>

      {results.length ? (
        <div className="grid items-start gap-x-8 gap-y-10 md:grid-cols-2 lg:gap-y-14">
          {results.map((app, index) => (
            <ShowcaseCard key={app.id} app={app} priority={index === 0} />
          ))}
        </div>
      ) : (
        <p className="text-muted">
          No apps match this service.{" "}
          <Link href="/" className="text-accent underline underline-offset-4">
            Show all apps
          </Link>
        </p>
      )}
    </>
  );
}

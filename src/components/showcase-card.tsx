import Image from "next/image";
import type { ShowcaseApp } from "@/db/schema";
import { ArrowUpRightIcon, CodeIcon } from "./icons";

type Props = { app: ShowcaseApp; priority: boolean };

export function ShowcaseCard({ app, priority }: Props) {
  const services = app.services.filter(Boolean);
  const stack = app.stack.filter(Boolean);
  const preview = app.screenshotUrl && (
    <Image
      src={app.screenshotUrl}
      alt={`${app.name} screenshot`}
      fill
      priority={priority}
      quality={88}
      sizes="(min-width: 1248px) 576px, (min-width: 768px) calc(50vw - 48px), calc(100vw - 40px)"
      className="object-contain"
    />
  );

  return (
    <article className="@container min-w-0">
      {preview && app.liveUrl ? (
        <a
          href={app.liveUrl}
          aria-label={`Open ${app.name} live demo`}
          target="_blank"
          rel="noreferrer"
          className="preview"
        >
          {preview}
        </a>
      ) : (
        <div className="preview">{preview || "No preview available"}</div>
      )}

      <h2 className="mt-4 text-2xl font-medium tracking-[-0.035em]">{app.name}</h2>
      {app.tagline && <p className="mt-1 text-muted">{app.tagline}</p>}

      <div className="mt-2 grid items-start">
        <div className="z-1 col-start-1 row-start-1 flex flex-wrap justify-self-start gap-x-4 sm:gap-x-6">
          {app.liveUrl && (
            <a href={app.liveUrl} target="_blank" rel="noreferrer" className="action text-accent">
              Live demo<span className="sr-only"> of {app.name}</span>
              <ArrowUpRightIcon className="size-4" />
            </a>
          )}
          {app.repoUrl && (
            <a href={app.repoUrl} target="_blank" rel="noreferrer" className="action">
              <CodeIcon className="size-4" />
              Code<span className="sr-only"> for {app.name}</span>
            </a>
          )}
        </div>

        {(app.description || services.length > 0 || stack.length > 0) && (
          <details className="group col-start-1 @min-[17rem]:row-start-1">
            <summary className="action w-fit text-muted @min-[17rem]:ml-auto">
              Details<span className="sr-only"> for {app.name}</span>
              <svg className="size-4" viewBox="0 0 16 16" stroke="currentColor" aria-hidden>
                <path d="M2 8h12" />
                <path className="group-open:hidden" d="M8 2v12" />
              </svg>
            </summary>
            <div className="space-y-4 pt-2 text-[0.9375rem] leading-relaxed">
              {app.description && <p>{app.description}</p>}
              {services.length > 0 && <p className="text-accent">{services.join(" · ")}</p>}
              {stack.length > 0 && (
                <ul className="list-disc space-y-1 pl-5 text-muted">
                  {stack.map((line) => <li key={line}>{line}</li>)}
                </ul>
              )}
            </div>
          </details>
        )}
      </div>
    </article>
  );
}

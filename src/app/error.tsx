"use client";

export default function GalleryError() {
  return (
    <div role="alert">
      <p>The gallery couldn&apos;t load the apps.</p>
      <button className="action text-accent" onClick={() => window.location.reload()}>
        Try again
      </button>
    </div>
  );
}

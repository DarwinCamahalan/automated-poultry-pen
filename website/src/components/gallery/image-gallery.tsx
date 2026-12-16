"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ImageOff } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useCapturedImages } from "@/hooks/use-captured-images";
import type { CapturedImage } from "@/lib/data";

const PER_PAGE = 12;
/** Four across at the widest grid, so the first four can be on screen at load. */
const ABOVE_FOLD = 4;

/** Images Captured: the pictures the Pi stores for training, 12 to a page, click to enlarge. */
export function ImageGallery() {
  const { images, state } = useCapturedImages();
  const [page, setPage] = useState(1);
  // `selected` deliberately keeps its value after the dialog closes, so the
  // content is still mounted while Radix closes it. The thumbnail that opened
  // it is remembered too: without putting focus back by hand, Escape left a
  // keyboard user on <body>, at the very top of the page.
  const [selected, setSelected] = useState<CapturedImage | null>(null);
  const [open, setOpen] = useState(false);
  const openedBy = useRef<HTMLButtonElement | null>(null);

  const pages = Math.max(1, Math.ceil(images.length / PER_PAGE));
  const visible = images.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div className="space-y-5">
      <div className="flex items-baseline justify-between gap-4">
        <h1 className="text-2xl font-semibold">Images Captured</h1>
        {state === "ready" && <span className="font-mono text-sm text-muted">{images.length} images</span>}
      </div>

      {state === "loading" && (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4" role="status" aria-label="Loading images">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="aspect-[4/3] animate-pulse rounded-lg bg-surface" />
          ))}
        </div>
      )}
      {state === "error" && (
        <p className="flex items-center gap-3 rounded-lg border border-danger/50 bg-surface p-5 text-sm">
          <Icon as={ImageOff} className="text-danger" /> The images could not be loaded.
        </p>
      )}
      {state === "ready" && images.length === 0 && (
        <p className="rounded-lg border border-dashed border-border p-10 text-center text-muted">No images have been captured yet.</p>
      )}

      {visible.length > 0 && (
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {visible.map((image, index) => (
            <li key={image.fileName}>
              <button
                type="button"
                onClick={(event) => {
                  openedBy.current = event.currentTarget;
                  setSelected(image);
                  setOpen(true);
                }}
                className="group block w-full cursor-pointer overflow-hidden rounded-lg border border-border bg-surface text-left transition-colors hover:border-muted"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image.url}
                  alt={`Thermal capture, ${image.fileName.replace(/\.jpe?g$/i, "")}`}
                  width={640}
                  height={480}
                  /* The top row is the largest thing painted on this page. Leaving it
                     lazy made it the LCP element and held first paint back. */
                  loading={index < ABOVE_FOLD ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : index < ABOVE_FOLD ? "auto" : "low"}
                  decoding={index < ABOVE_FOLD ? "sync" : "async"}
                  className="aspect-[4/3] w-full object-cover"
                />
                <span className="block px-3 py-2 font-mono text-xs text-muted group-hover:text-foreground">{image.fileName}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {pages > 1 && (
        <nav aria-label="Pages" className="flex items-center justify-center gap-1.5">
          <Button variant="ghost" size="icon" aria-label="Previous page" disabled={page === 1} onClick={() => setPage(page - 1)}>
            <Icon as={ChevronLeft} />
          </Button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <Button
              key={n}
              variant={n === page ? "primary" : "ghost"}
              size="icon"
              aria-label={`Page ${n}`}
              aria-current={n === page ? "page" : undefined}
              onClick={() => setPage(n)}
              className="font-mono"
            >
              {n}
            </Button>
          ))}
          <Button variant="ghost" size="icon" aria-label="Next page" disabled={page === pages} onClick={() => setPage(page + 1)}>
            <Icon as={ChevronRight} />
          </Button>
        </nav>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        {selected && (
          <DialogContent
            title={selected.fileName}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              openedBy.current?.focus();
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={selected.url} alt={`Thermal capture, ${selected.fileName}`} className="max-h-[75vh] w-full bg-background object-contain" />
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}

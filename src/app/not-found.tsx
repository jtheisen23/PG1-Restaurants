import { Button, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container>
      <div className="py-28 text-center sm:py-40">
        <p className="display text-6xl" style={{ color: "var(--accent)" }}>
          404
        </p>
        <h1 className="display mt-5 text-3xl sm:text-4xl">We couldn&rsquo;t find that page.</h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed muted">
          The link may be out of date. Try our brands, careers, or head back home.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button href="/">Back home</Button>
          <Button href="/careers" variant="outline">
            Careers
          </Button>
        </div>
      </div>
    </Container>
  );
}

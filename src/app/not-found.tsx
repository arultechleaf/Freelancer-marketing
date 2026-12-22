import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="section page-header center">
      <Container>
        <h1 className="page-title">404</h1>
        <p className="lead">This page doesn&apos;t exist.</p>
        <Button href="/">Back home</Button>
      </Container>
    </section>
  );
}

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main
        id="contenido"
        className="container-page flex min-h-[70vh] flex-col items-center justify-center py-20 text-center"
      >
        <p className="text-7xl font-bold bg-gradient-brand">404</p>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight">
          No encontramos esta página
        </h1>
        <p className="mt-3 max-w-md text-[var(--color-fg-muted)]">
          El enlace puede estar roto o el proyecto que buscas ya no está
          disponible.
        </p>
        <Link href="/" className="btn btn-primary mt-8">
          Volver al inicio
        </Link>
      </main>
      <Footer />
    </>
  );
}

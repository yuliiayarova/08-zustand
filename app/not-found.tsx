import { Metadata } from "next";
import css from "./Home.module.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://07-routing-nextjs-umber-six.vercel.app"),
  title: "404 - Page not found",
  description: "The page you are looking for does not exist",
  alternates: {
    canonical: "/not-found",
  },
  openGraph: {
    title: "Page not found",
    description: "The page you are looking for does not exist",
    url: "https://07-routing-nextjs-umber-six.vercel.app/not-found",
    siteName: "NoteHub",
    images: [
      {
        url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
        width: 1200,
        height: 630,
        alt: "NoteHub app",
      },
    ],
  },
};

export default function NotFound() {
  return (
    <>
      <h1 className={css.title}>404 - Page not found</h1>
      <p className={css.description}>
        Sorry, the page you are looking for does not exist.
      </p>
    </>
  );
}

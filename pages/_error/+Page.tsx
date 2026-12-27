import { PageHeading } from "@/components/PageHeading";
import { usePageContext } from "vike-react/usePageContext";

export default function Page() {
  const { is404 } = usePageContext();

  return (
    <>
      <PageHeading>{is404 ? "Page not found" : "Something went wrong"}</PageHeading>
      <section className="page-width space-y-6 pb-24">
        <p className="max-w-[35em] text-lg sm:text-xl">
          {is404
            ? "The page you're looking for doesn't exist or has moved."
            : "An unexpected error occurred. Please try again later."}
        </p>
        <a href="/" className="text-link-lone">Back to the homepage</a>
      </section>
    </>
  );
}

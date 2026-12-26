import Link from "next/link";
import ClientApp from "@/components/ClientApp";

export default function Page() {
  return (
    <>
      <ClientApp />
      <Link className="privacy-link" href="/privacy">
        Privacy
      </Link>
    </>
  );
}

import Link from "next/link";
import { Page, PageHead } from "@/components/ui";

export default function NotFound() {
  return (
    <Page>
      <PageHead title="We can't find that page">
        <p>The link may be old. These will get you where you need to go.</p>
      </PageHead>
      <ul className="space-y-3">
        <li><Link href="/find-my-benefits" className="btn-primary">Check my benefits</Link></li>
        <li><Link href="/county" className="link inline-flex min-h-11 items-center">Find help in your county</Link></li>
        <li><Link href="/help" className="link inline-flex min-h-11 items-center">How to apply</Link></li>
      </ul>
    </Page>
  );
}

import Link from "next/link";
import PageHead from "@/components/PageHead";
export default function NotFound() {
  return <PageHead title="This page does not exist"><p>The link may be old. Start again from the <Link href="/">home page</Link>.</p></PageHead>;
}

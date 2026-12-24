import Shell from "@/components/Shell";
import Cta from "@/components/Cta";
export default function NotFound() {
  return <Shell><section className="container-x py-28"><h1 className="display text-5xl">This page does not exist</h1><p className="mb-8 mt-4 text-muted">The address may have changed.</p><Cta /></section></Shell>;
}

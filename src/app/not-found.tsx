import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return <main className="not-found"><span className="eyebrow">404 / A DIFFERENT DIRECTION</span><h1>This page is<br /><em>off the books.</em></h1><p>Let’s get you back to the portfolio.</p><Link className="button button-primary" href="/"><ArrowLeft size={17} aria-hidden="true" />Back to the portfolio</Link></main>;
}

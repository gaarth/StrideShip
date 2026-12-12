import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BookDemoLink({ label = "Book a demo" }: { label?: string }) {
  return (
    <Button asChild className="route-cta h-11 px-5">
      <Link href="/book-a-demo">{label}<ArrowRight data-icon="inline-end" /></Link>
    </Button>
  );
}

export function FreightPhoto({ src, alt, sizes = "(max-width: 760px) 92vw, 42vw" }: {
  src: string; alt: string; sizes?: string;
}) {
  return (
    <div className="freight-photo">
      <Image src={src} alt={alt} fill sizes={sizes} />
    </div>
  );
}

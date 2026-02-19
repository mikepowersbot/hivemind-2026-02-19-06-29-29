import Link from "next/link";

export function Footer() {
  const projectName = "HiveMind";
  const year = new Date().getFullYear();
  return (
    <footer className="border-t bg-muted/30">
      <div className="container flex flex-col gap-4 py-8 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-muted-foreground">
          © {year} {projectName}. All rights reserved.
        </p>
        <ul className="flex flex-wrap gap-6 text-sm text-muted-foreground">
          <li>
            <Link href="/about" className="hover:text-foreground">About</Link>
          </li>
          <li>
            <Link href="/terms" className="hover:text-foreground">Terms</Link>
          </li>
          <li>
            <Link href="/privacy" className="hover:text-foreground">Privacy</Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}

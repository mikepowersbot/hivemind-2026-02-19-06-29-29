import Link from "next/link";

export function Navbar() {
  const projectName = "HiveMind";
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container flex h-14 items-center justify-between">
        <Link href="/" className="font-semibold text-foreground hover:opacity-80">
          {projectName}
        </Link>
        <ul className="flex items-center gap-6 text-sm text-muted-foreground">
          <li>
            <Link href="/" className="hover:text-foreground">Home</Link>
          </li>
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
      </nav>
    </header>
  );
}

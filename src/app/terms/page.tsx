import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function TermsPage() {
  const projectName = "HiveMind";
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="container max-w-3xl py-12 md:py-16">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Terms of Service</h1>
          <p className="mt-2 text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
          <div className="mt-8 space-y-6 text-muted-foreground">
            <section>
              <h2 className="text-lg font-semibold text-foreground">1. Acceptance of Terms</h2>
              <p className="mt-2">
                By using {projectName}, you agree to these Terms of Service. Please read them carefully.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-foreground">2. Use of Service</h2>
              <p className="mt-2">
                You may use this service only for lawful purposes and in accordance with these terms.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-foreground">3. Contact</h2>
              <p className="mt-2">
                For questions about these terms, please contact us through the channels provided on this site.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

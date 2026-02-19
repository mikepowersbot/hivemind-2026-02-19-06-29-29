import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function PrivacyPage() {
  const projectName = "HiveMind";
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="container max-w-3xl py-12 md:py-16">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Privacy Policy</h1>
          <p className="mt-2 text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
          <div className="mt-8 space-y-6 text-muted-foreground">
            <section>
              <h2 className="text-lg font-semibold text-foreground">1. Information We Collect</h2>
              <p className="mt-2">
                {projectName} may collect information you provide when you use our service, such as account details and usage data.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-foreground">2. How We Use It</h2>
              <p className="mt-2">
                We use collected information to operate and improve the service and to communicate with you.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-foreground">3. Your Rights</h2>
              <p className="mt-2">
                You may request access, correction, or deletion of your personal data. Contact us for more information.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

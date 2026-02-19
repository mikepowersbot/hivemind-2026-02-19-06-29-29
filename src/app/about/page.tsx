import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function AboutPage() {
  const projectName = "HiveMind";
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="container max-w-3xl py-12 md:py-16">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">About {projectName}</h1>
          <p className="mt-4 text-muted-foreground">
            This is the about page for {projectName}. Add your company or product story here.
          </p>
          <section className="mt-8 space-y-4">
            <h2 className="text-xl font-semibold">Our mission</h2>
            <p className="text-muted-foreground">
              Replace this placeholder with your mission and values.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

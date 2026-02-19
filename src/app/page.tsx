import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const projectName = "HiveMind";
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="container flex flex-col items-center justify-center gap-8 py-24 md:py-32">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            Welcome to {projectName}
          </h1>
          <p className="max-w-2xl text-center text-lg text-muted-foreground">
            Get started by editing the pages and components in this project.
          </p>
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="text-2xl">{projectName}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                This is your project landing page. Customize it to fit your needs.
              </p>
            </CardContent>
          </Card>
        </section>
      </main>
      <Footer />
    </div>
  );
}

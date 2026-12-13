import Container from "@/components/container";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { projects } from "@/lib/projects.data";
import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Projects",
  description: "Things I have built and shipped.",
};

export default function ProjectsPage(): React.ReactElement {
  return (
    <Container>
      <h1 className="inline-block font-black text-4xl lg:text-5xl">Projects</h1>
      <p className="mt-4 text-xl text-muted-foreground">Things I have built and shipped.</p>
      <hr className="my-8" />
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {projects.map((p) => (
          <Card key={p.url} className="overflow-hidden rounded-lg border">
            <a href={p.url} target="_blank" rel="noreferrer">
              <Image
                src={p.image}
                alt={`${p.title} homepage`}
                width={1200}
                height={750}
                className="w-full object-cover aspect-[16/10]"
              />
            </a>
            <CardHeader className="p-6 pb-2">
              <CardTitle>{p.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 px-6 pb-6">
              {p.blurb.split("\n\n").map((para) => (
                <p key={para} className="text-muted-foreground">
                  {para}
                </p>
              ))}
              {[
                { label: `Visit ${new URL(p.url).hostname}`, url: p.url },
                ...("links" in p ? p.links : []),
              ].map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block font-bold underline underline-offset-4 hover:text-primary"
                >
                  {l.label} →
                </a>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </Container>
  );
}

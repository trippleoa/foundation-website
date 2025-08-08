import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const projects = [
  {
    title: 'Education for All',
    description: 'Providing access to quality education for underprivileged children, ensuring they have the tools to build a better future.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'children studying school',
    link: '#',
  },
  {
    title: 'Women Empowerment Workshops',
    description: 'Conducting skill-development workshops to help women achieve financial independence and self-reliance.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'women learning skills',
    link: '#',
  },
  {
    title: 'Healthcare & Nutrition',
    description: 'Ensuring mothers and children have access to essential healthcare services and nutritious food.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'mother child healthcare',
    link: '#',
  },
];

export function Projects() {
  return (
    <section id="projects" className="bg-muted py-12 md:py-24 lg:py-32">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Our Key Initiatives
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
            We are actively working on several projects to address the critical
            needs of the communities we serve.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.title} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
              <CardHeader className="p-0">
                <Image
                  src={project.image}
                  alt={project.title}
                  data-ai-hint={project.aiHint}
                  width={600}
                  height={400}
                  className="w-full h-48 object-cover"
                />
              </CardHeader>
              <div className="p-6 flex flex-col flex-grow">
                <CardTitle className="font-headline">{project.title}</CardTitle>
                <CardDescription className="mt-2 flex-grow">{project.description}</CardDescription>
                <CardFooter className="p-0 pt-4 mt-auto">
                    <Button asChild variant="outline">
                        <Link href={project.link}>Learn More</Link>
                    </Button>
                </CardFooter>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

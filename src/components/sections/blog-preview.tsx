import Link from 'next/link';
import Image from 'next/image';
import { getBlogPosts } from '@/lib/blog';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function BlogPreview() {
  const latestPosts = getBlogPosts().slice(0, 3);

  return (
    <section id="blog" className="py-12 md:py-24 lg:py-32">
      <div className="container">
        <div className="flex flex-col items-center text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            From the Field
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground md:text-xl/relaxed">
            Read stories of hope, transformation, and the incredible work being
            done thanks to your support.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((post) => (
            <Card key={post.slug} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
              <Link href={`/blog/${post.slug}`} className="block">
                <Image
                  src={post.image}
                  alt={post.title}
                  data-ai-hint={post.aiHint}
                  width={600}
                  height={400}
                  className="h-48 w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </Link>
              <div className="p-6 flex flex-col flex-grow">
                <CardHeader className="p-0">
                  <p className="text-sm text-muted-foreground">{post.date}</p>
                  <CardTitle className="font-headline mt-2">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0 pt-4 flex-grow">
                  <CardDescription>{post.excerpt}</CardDescription>
                </CardContent>
                <div className="pt-4 mt-auto">
                    <Button asChild variant="link" className="p-0 h-auto text-primary">
                        <Link href={`/blog/${post.slug}`}>Read More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild size="lg" variant="outline">
            <Link href="/blog">View All Posts</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

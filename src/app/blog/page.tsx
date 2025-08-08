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

export const metadata = {
  title: 'Blog | HopeHarbor Foundation',
  description: 'News, stories, and updates from the HopeHarbor Foundation.',
};

export default function BlogPage() {
  const posts = getBlogPosts();

  return (
    <div className="bg-muted">
      <div className="container py-12 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Our Stories
          </h1>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
            Discover the impact of your support through stories of hope, progress, and community empowerment.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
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
      </div>
    </div>
  );
}

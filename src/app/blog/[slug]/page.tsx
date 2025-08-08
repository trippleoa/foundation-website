import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getBlogPostBySlug, getBlogPosts } from '@/lib/blog';
import type { Metadata } from 'next'

type Props = {
  params: { slug: string }
}

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const post = getBlogPostBySlug(params.slug)
 
  if (!post) {
    return {
      title: 'Post Not Found'
    }
  }
 
  return {
    title: `${post.title} | HopeHarbor Foundation`,
    description: post.excerpt,
  }
}

export async function generateStaticParams() {
  const posts = getBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="py-12 md:py-24">
      <div className="container max-w-4xl">
        <header className="mb-8 text-center">
          <p className="mb-2 text-sm text-muted-foreground">{post.date}</p>
          <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
            {post.title}
          </h1>
        </header>

        <Image
          src={post.image}
          alt={post.title}
          data-ai-hint={post.aiHint}
          width={1200}
          height={600}
          className="aspect-video w-full rounded-lg object-cover shadow-lg"
          priority
        />

        <div
          className="prose prose-lg dark:prose-invert mx-auto mt-12 max-w-none prose-p:text-foreground/80 prose-headings:font-headline prose-headings:text-foreground"
          dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br />') }}
        />
      </div>
    </article>
  );
}

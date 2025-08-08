'use client';

import { useState, useTransition } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { handleSuggestTags } from '@/app/actions';
import { Loader2, Wand2 } from 'lucide-react';

const formSchema = z.object({
  title: z.string().min(2, {
    message: 'Title must be at least 2 characters.',
  }),
  blogPostContent: z.string().min(100, {
    message: 'Content must be at least 100 characters.',
  }),
});

export default function NewBlogPostPage() {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const [suggestedTags, setSuggestedTags] = useState<string[]>([]);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      blogPostContent: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: 'Post Published!',
      description: 'Your new blog post has been successfully published.',
    });
  }

  const onSuggestTags = () => {
    const content = form.getValues('blogPostContent');
    if (content.length < 50) {
      toast({
        variant: 'destructive',
        title: 'Content too short',
        description: 'Please write at least 50 characters before suggesting tags.',
      });
      return;
    }
    startTransition(async () => {
      const result = await handleSuggestTags(content);
      if (result.success && result.tags) {
        setSuggestedTags(result.tags);
        toast({
          title: 'Tags Suggested!',
          description: 'AI has suggested some emotional tags for your post.',
        });
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error || 'Failed to suggest tags.',
        });
      }
    });
  };

  return (
    <div className="container py-12 md:py-24">
      <Card className="mx-auto max-w-3xl">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Create New Post</CardTitle>
          <CardDescription>
            Write a new blog post to share updates and stories with your audience.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input placeholder="A Heartwarming Story of..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="blogPostContent"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Content</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Tell your story..."
                        className="min-h-[300px]"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      This is the main body of your blog post.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <div className="space-y-4 rounded-lg border p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="font-semibold">Emotional Tags</h3>
                        <p className="text-sm text-muted-foreground">
                            Let AI suggest emotional tags based on your content.
                        </p>
                    </div>
                    <Button type="button" variant="outline" onClick={onSuggestTags} disabled={isPending}>
                        {isPending ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                            <Wand2 className="mr-2 h-4 w-4" />
                        )}
                        Suggest Tags
                    </Button>
                </div>
                {suggestedTags.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-4 border-t">
                        {suggestedTags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="capitalize">
                            {tag}
                            </Badge>
                        ))}
                    </div>
                )}
              </div>

              <Button type="submit">Publish Post</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}

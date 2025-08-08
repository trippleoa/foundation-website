import { Hero } from '@/components/sections/hero';
import { AboutUs } from '@/components/sections/about-us';
import { Projects } from '@/components/sections/projects';
import { BlogPreview } from '@/components/sections/blog-preview';
import { Contact } from '@/components/sections/contact';

export default function Home() {
  return (
    <>
      <Hero />
      <AboutUs />
      <Projects />
      <BlogPreview />
      <Contact />
    </>
  );
}

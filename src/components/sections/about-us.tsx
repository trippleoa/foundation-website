import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { HeartHandshake, ShieldCheck, TrendingUp } from 'lucide-react';

const values = [
  {
    icon: <HeartHandshake className="h-8 w-8 text-primary" />,
    title: 'Our Mission',
    description:
      'To provide comprehensive support to vulnerable women and children, fostering an environment of safety, growth, and empowerment.',
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: 'Our Values',
    description:
      'We operate with compassion, integrity, and respect, ensuring every individual is treated with dignity and care.',
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-primary" />,
    title: 'Our Impact',
    description:
      'Since our inception, we have positively impacted over 10,000 lives through education, healthcare, and direct support programs.',
  },
];

export function AboutUs() {
  return (
    <section id="about" className="py-12 md:py-24 lg:py-32">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Who We Are
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            HopeHarbor Foundation is a non-profit organization committed to
            creating lasting change in the lives of women and children. We
            believe in a world where everyone has the chance to thrive.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {values.map((value) => (
            <Card key={value.title} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  {value.icon}
                </div>
                <CardTitle className="font-headline mt-4">{value.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CreditCard, Landmark } from 'lucide-react';

export const metadata = {
  title: 'Donate | HopeHarbor Foundation',
  description: 'Support our mission by making a donation today.',
};

function PayPalIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
      >
        <path d="M10.4 3.9c-1.4 1-1.6 3.1-1.6 3.1 0 1.5 1.1 2.9 2.6 2.9H17c.5 0 1.1-.3 1.3-.8s.3-1.2.1-1.7c-.2-.6-.6-1-1.2-1.2-1-.4-2.2-.5-3.1-.9-1.3-.5-2.2-1.6-2.2-1.6-.2-.3-.4-.5-.4-.8 0-.3.2-.6.5-.8.3-.2.6-.3.9-.3H17c1.3 0 2.5.8 2.9 1.9.3.8.1 1.7-.4 2.3" />
        <path d="M8.8 10.3c-1.4 1-1.6 3.1-1.6 3.1 0 1.5 1.1 2.9 2.6 2.9H16c.5 0 1.1-.3 1.3-.8.2-.5.3-1.2.1-1.7-.2-.6-.6-1-1.2-1.2-1-.4-2.2-.5-3.1-.9-1.3-.5-2.2-1.6-2.2-1.6-.2-.3-.4-.5-.4-.8 0-.3.2-.6.5-.8.3-.2.6-.3.9-.3H16c1.3 0 2.5.8 2.9 1.9.3.8.1 1.7-.4 2.3" />
        <path d="M4.3 8.6c-1 0-1.8.8-1.8 1.8s.8 1.8 1.8 1.8h1.8a1.8 1.8 0 0 1 1.8 1.8v0c0 1-.8 1.8-1.8 1.8h-1.8c-1 0-1.8.8-1.8 1.8s.8 1.8 1.8 1.8h1.8a1.8 1.8 0 0 0 1.8-1.8v0c0-1 .8-1.8 1.8-1.8" />
      </svg>
    );
}
  

export default function DonatePage() {
  return (
    <div className="container flex min-h-[calc(100vh-4rem)] items-center justify-center py-12 md:py-24">
      <Card className="w-full max-w-lg shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-3xl">Support Our Cause</CardTitle>
          <CardDescription>
            Your generous donation helps us continue our vital work. Every
            contribution makes a difference.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="paypal" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="paypal"><PayPalIcon className="mr-2 h-4 w-4" /> PayPal</TabsTrigger>
              <TabsTrigger value="paystack"><Landmark className="mr-2 h-4 w-4" /> Paystack</TabsTrigger>
            </TabsList>
            <div className="mt-6 space-y-4">
                <div className="grid grid-cols-4 gap-2">
                    <Button variant="outline">$10</Button>
                    <Button variant="outline">$25</Button>
                    <Button variant="outline">$50</Button>
                    <Button variant="outline">$100</Button>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="amount">Or enter a custom amount</Label>
                    <Input id="amount" type="number" placeholder="25.00" />
                </div>
            </div>
            <TabsContent value="paypal">
              <form className="mt-6 space-y-4">
                <Button className="w-full" size="lg">
                  Donate with PayPal
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  You will be redirected to PayPal to complete your donation.
                </p>
              </form>
            </TabsContent>
            <TabsContent value="paystack">
              <form className="mt-6 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email-paystack">Email Address</Label>
                  <Input id="email-paystack" type="email" placeholder="m@example.com" />
                </div>
                <Button className="w-full" size="lg">
                  Donate with Paystack
                </Button>
                 <p className="text-center text-xs text-muted-foreground">
                  Secure payments powered by Paystack.
                </p>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

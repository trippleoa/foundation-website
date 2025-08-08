import Link from 'next/link';
import { HeartHandshake, Github, Twitter, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full border-t bg-card">
      <div className="container grid items-center gap-8 pb-8 pt-6 md:py-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center space-x-2">
            <HeartHandshake className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold font-headline">HopeHarbor Foundation</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="#" aria-label="Twitter">
              <Twitter className="h-6 w-6 text-muted-foreground transition-colors hover:text-foreground" />
            </Link>
            <Link href="#" aria-label="GitHub">
              <Github className="h-6 w-6 text-muted-foreground transition-colors hover:text-foreground" />
            </Link>
            <Link href="mailto:info@hopeharbor.org" aria-label="Email">
              <Mail className="h-6 w-6 text-muted-foreground transition-colors hover:text-foreground" />
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <h4 className="font-headline text-sm font-medium">Get Involved</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/donate" className="text-muted-foreground hover:text-foreground">
                  Donate
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-foreground">
                  Volunteer
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline text-sm font-medium">About</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/#about" className="text-muted-foreground hover:text-foreground">
                  Our Mission
                </Link>
              </li>
              <li>
                <Link href="/#projects" className="text-muted-foreground hover:text-foreground">
                  Our Work
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline text-sm font-medium">Resources</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/blog" className="text-muted-foreground hover:text-foreground">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-foreground">
                  Reports
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline text-sm font-medium">Legal</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="#" className="text-muted-foreground hover:text-foreground">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-foreground">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-4 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} HopeHarbor Foundation. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

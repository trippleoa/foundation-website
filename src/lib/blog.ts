export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
  aiHint: string;
}

const blogPosts: BlogPost[] = [
  {
    slug: 'a-day-at-the-community-center',
    title: 'A Day at the Community Center',
    date: 'October 26, 2023',
    excerpt: 'Join us for a heartwarming look at the daily activities and smiling faces at our bustling community center.',
    content: `
The sun streams through the large windows of the HopeHarbor community center, illuminating a room buzzing with energy. In one corner, a group of children are gathered around a table, their heads bent in concentration over a colorful art project. Their laughter occasionally bubbles up, a joyful sound that fills the space.

In another area, several women are engaged in a lively discussion during a financial literacy workshop. They share stories, ask questions, and empower one another with newfound knowledge. This is more than just a class; it's a support system, a place where friendships are forged and confidence is built.

Every day at the center is a testament to the resilience and spirit of our community. Thanks to the generous support of our donors, we can provide a safe and nurturing environment where women and children can learn, grow, and thrive.
    `,
    image: 'https://placehold.co/800x400.png',
    aiHint: 'community center children',
  },
  {
    slug: 'celebrating-literacy-week',
    title: 'Celebrating Literacy Week with Joy',
    date: 'September 15, 2023',
    excerpt: 'Our annual Literacy Week was a huge success, filled with reading, storytelling, and creative expression.',
    content: `
Books opened up new worlds for our children during this year's Literacy Week. The entire week was a celebration of stories, imagination, and the power of words. We hosted guest readers who brought tales to life with animated voices, and the children even had the chance to write and illustrate their own stories.

One of the highlights was the "book parade," where children dressed up as their favorite characters. The creativity on display was astounding, and the pride on their faces was a joy to behold.

Literacy is a fundamental skill that opens doors to endless opportunities. By fostering a love for reading, we are investing in the future of every child who walks through our doors.
    `,
    image: 'https://placehold.co/800x400.png',
    aiHint: 'children reading books',
  },
  {
    slug: 'health-and-wellness-fair',
    title: 'Our First Annual Health and Wellness Fair',
    date: 'August 02, 2023',
    excerpt: 'We successfully hosted our first Health and Wellness Fair, providing essential services and information to local families.',
    content: `
Access to healthcare is a critical need in our community. That's why we were so thrilled to host our first-ever Health and Wellness Fair. In partnership with local clinics and healthcare professionals, we provided free health screenings, nutritional counseling, and wellness workshops for women and children.

The turnout was overwhelming, highlighting the urgent need for such initiatives. Families left with valuable information, access to resources, and a renewed focus on their health. It was a day of care, community, and connection, and we are already planning for next year's event.
    `,
    image: 'https://placehold.co/800x400.png',
    aiHint: 'community health fair',
  },
];

export function getBlogPosts(): BlogPost[] {
  return blogPosts;
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

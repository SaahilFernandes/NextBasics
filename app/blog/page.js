import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

// Mock data for blog posts
const posts = [
  { id: 1, title: "Getting Started with Next.js", description: "A beginner's guide to the best React framework." },
  { id: 2, title: "Styling with Tailwind CSS", description: "Learn how to rapidly build modern websites." },
  { id: 3, title: "Understanding React Hooks", description: "A deep dive into useState and useEffect." },
  { id: 4, title: "State Management in React", description: "Comparing Redux, Zustand, and Context API." },
  { id: 5, title: "Deploying Your Next.js App", description: "Ship your application to production with Vercel." },
  { id: 6, title: "Post to Trigger an Error", description: "Clicking this post will show the error boundary." },
];

export default function BlogPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Blog Posts</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Link href={`/blog/${post.id}`} key={post.id}>
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>{post.title}</CardTitle>
                <CardDescription>{post.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
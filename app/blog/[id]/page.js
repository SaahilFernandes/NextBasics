import { notFound } from 'next/navigation';

// Re-using the same mock data
const posts = [
  { id: 1, title: "Getting Started with Next.js", content: "Detailed content about getting started..." },
  { id: 2, title: "Styling with Tailwind CSS", content: "Detailed content about Tailwind..." },
  { id: 3, title: "Understanding React Hooks", content: "Detailed content about hooks..." },
  { id: 4, title: "State Management in React", content: "Detailed content about state management..." },
  { id: 5, title: "Deploying Your Next.js App", content: "Detailed content about deployment..." },
  { id: 6, title: "Post to Trigger an Error", content: "This content is here to test the error boundary." },
];

export default function BlogPostPage({ params }) {
  const postId = parseInt(params.id);

  // Requirement: Trigger an error if the id > 5
  if (postId > 5) {
    throw new Error("Oh no! An error occurred while fetching this post.");
  }

  const post = posts.find((p) => p.id === postId);

  // If post is not found, show the 404 page
  if (!post) {
    notFound();
  }

  return (
    <article className="prose lg:prose-xl">
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </article>
  );
}
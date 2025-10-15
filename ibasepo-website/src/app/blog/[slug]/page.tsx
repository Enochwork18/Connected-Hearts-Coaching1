import { notFound } from 'next/navigation';
import Image from 'next/image';

async function getPost(slug: string) {
  // TODO: Replace with actual API call
  if (slug === 'not-found') {
      return null;
  }
  return {
    title: 'Sample Blog Post',
    content: '<p>This is the full content of the blog post. It can contain <strong>HTML</strong> tags.</p>',
    featuredImage: 'https://via.placeholder.com/800x400',
    publishedAt: new Date().toISOString(),
    author: 'Elizabeth Omolara'
  };
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="container mx-auto p-4">
      <article className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold my-4">{post.title}</h1>
        <div className="text-gray-500 text-sm mb-4">
          <span>By {post.author}</span> | <span>Published on {new Date(post.publishedAt).toLocaleDateString()}</span>
        </div>
        <div className="relative w-full h-96 rounded-lg my-4 overflow-hidden">
            <Image src={post.featuredImage} alt={post.title} fill style={{objectFit: 'cover'}} />
        </div>
        <div
          className="prose lg:prose-xl max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </article>
    </div>
  );
}
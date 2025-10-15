import Link from 'next/link';
import Image from 'next/image';

async function getPosts() {
  // TODO: Replace with actual API call
  return [
    { slug: 'post-1', title: 'First Blog Post', excerpt: 'This is the excerpt for the first post.', featuredImage: 'https://via.placeholder.com/400x250' },
    { slug: 'post-2', title: 'Second Blog Post', excerpt: 'This is the excerpt for the second post.', featuredImage: 'https://via.placeholder.com/400x250' },
    { slug: 'post-3', title: 'Third Blog Post', excerpt: 'This is the excerpt for the third post.', featuredImage: 'https://via.placeholder.com/400x250' },
  ];
}

export default async function BlogListPage() {
  const posts = await getPosts();

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold text-center my-8">Our Blog</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`}>
            <div className="border rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="relative w-full h-48">
                <Image src={post.featuredImage} alt={post.title} fill style={{objectFit: 'cover'}} />
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold mb-2">{post.title}</h2>
                <p className="text-gray-700">{post.excerpt}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';

interface Post {
    id: number;
    slug: string;
    title: string;
    status: string;
    createdAt: Date;
}

export default function AdminBlogPage() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // In a real app, you would fetch this data from your API
        // For now, we use placeholder data
        const mockPosts = [
            { id: 1, slug: 'sample-post-1', title: 'Sample Post 1', status: 'PUBLISHED', createdAt: new Date() },
            { id: 2, slug: 'sample-post-2', title: 'Sample Post 2', status: 'DRAFT', createdAt: new Date() },
        ];
        setPosts(mockPosts);
        setIsLoading(false);
    }, []);

    const handleDelete = async (slug: string) => {
        if (window.confirm('Are you sure you want to delete this post?')) {
            const response = await fetch(`/api/posts/${slug}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                setPosts(posts.filter(p => p.slug !== slug));
            } else {
                alert('Failed to delete post.');
            }
        }
    };

    if (isLoading) {
        return <div className="container mx-auto p-4">Loading...</div>;
    }

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Blog Posts</h1>
        <Link href="/admin/blog/new" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          New Post
        </Link>
      </div>
      <div className="bg-white shadow-md rounded">
        <table className="min-w-full table-auto">
          <thead>
            <tr className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
              <th className="py-3 px-6 text-left">Title</th>
              <th className="py-3 px-6 text-left">Status</th>
              <th className="py-3 px-6 text-center">Created At</th>
              <th className="py-3 px-6 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm font-light">
            {posts.map((post) => (
              <tr key={post.id} className="border-b border-gray-200 hover:bg-gray-100">
                <td className="py-3 px-6 text-left whitespace-nowrap">{post.title}</td>
                <td className="py-3 px-6 text-left">
                    <span className={`py-1 px-3 rounded-full text-xs ${post.status === 'PUBLISHED' ? 'bg-green-200 text-green-800' : 'bg-yellow-200 text-yellow-800'}`}>
                        {post.status}
                    </span>
                </td>
                <td className="py-3 px-6 text-center">{new Date(post.createdAt).toLocaleDateString()}</td>
                <td className="py-3 px-6 text-center">
                  <div className="flex item-center justify-center">
                    <Link href={`/admin/blog/edit/${post.slug}`} className="w-4 mr-2 transform hover:text-purple-500 hover:scale-110">
                      {/* Edit Icon */}
                    </Link>
                    <button onClick={() => handleDelete(post.slug)} className="w-4 mr-2 transform hover:text-red-500 hover:scale-110">
                      {/* Delete Icon */}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
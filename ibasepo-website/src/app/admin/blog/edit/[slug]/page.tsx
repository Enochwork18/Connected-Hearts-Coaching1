'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

// In a real app, this would be fetched from the API
const mockCategories = [
  { id: 1, name: 'Relationships' },
  { id: 2, name: 'Faith' },
  { id: 3, name: 'Parenting' },
  { id: 4, name: 'Personal Growth' },
];

export default function EditPostPage({ params }: { params: { slug: string } }) {
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState(params.slug);
  const [content, setContent] = useState('');
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function fetchPost() {
      const response = await fetch(`/api/posts/${params.slug}`);
      if (response.ok) {
        const post = await response.json();
        setTitle(post.title);
        setSlug(post.slug);
        setContent(post.content);
        // Assuming the post object has a 'categories' array with at least one category
        if (post.categories && post.categories.length > 0) {
            setCategoryId(post.categories[0].id);
        }
      } else {
        setError('Failed to fetch post data.');
      }
      setIsLoading(false);
    }
    // Mocking fetch since no DB
    // fetchPost();
    setTitle('Sample Post to Edit');
    setContent('This is some sample content to edit.');
    setCategoryId(1); // Mock category
    setIsLoading(false);
  }, [params.slug]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryId) {
        setError('Please select a category.');
        return;
    }
    setError(null);

    const response = await fetch(`/api/posts/${params.slug}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, slug, content, categoryId }),
    });

    if (response.ok) {
      router.push('/admin/blog');
    } else {
      const data = await response.json();
      setError(data.error || 'Failed to update post');
    }
  };

  if (isLoading) {
    return <div className="container mx-auto p-4">Loading...</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Edit Blog Post</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md">
        {error && <div className="bg-red-100 text-red-700 p-3 mb-4 rounded">{error}</div>}
        <div className="mb-4">
          <label htmlFor="title" className="block text-gray-700 font-bold mb-2">Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="slug" className="block text-gray-700 font-bold mb-2">Slug</label>
          <input
            id="slug"
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="category" className="block text-gray-700 font-bold mb-2">Category</label>
          <select
            id="category"
            value={categoryId ?? ''}
            onChange={(e) => setCategoryId(Number(e.target.value))}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            required
          >
            <option value="" disabled>Select a category</option>
            {mockCategories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>
        <div className="mb-6">
          <label htmlFor="content" className="block text-gray-700 font-bold mb-2">Content</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-48"
            required
          />
        </div>
        <div className="flex items-center justify-between">
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            Update Post
          </button>
        </div>
      </form>
    </div>
  );
}
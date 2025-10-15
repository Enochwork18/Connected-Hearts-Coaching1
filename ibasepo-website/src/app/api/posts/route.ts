import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const postSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  content: z.string().min(1, 'Content is required'),
  slug: z.string().min(1, 'Slug is required').regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Invalid slug format'),
  categoryId: z.number().int().positive(),
  tagIds: z.array(z.number().int().positive()).optional(),
});

export async function GET() {
  try {
    // TODO: Connect to actual database
    const posts = await prisma.blogPost.findMany({
      include: {
        categories: true,
        tags: true,
      },
    });
    return NextResponse.json(posts);
  } catch (error) {
    console.error('Error fetching posts:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validation = postSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(validation.error.errors, { status: 400 });
    }

    const { title, content, slug, categoryId, tagIds } = validation.data;

    // TODO: Connect to actual database
    const newPost = await prisma.blogPost.create({
      data: {
        title,
        content,
        slug,
        categories: {
          connect: { id: categoryId },
        },
        tags: {
          connect: tagIds?.map(id => ({ id })),
        },
      },
    });

    return NextResponse.json(newPost, { status: 201 });
  } catch (error) {
    console.error('Error creating post:', error);
    // Handle potential unique constraint violation for slug
    if (error instanceof Error && error.message.includes('Unique constraint failed')) {
        return NextResponse.json({ error: 'Slug already exists' }, { status: 409 });
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
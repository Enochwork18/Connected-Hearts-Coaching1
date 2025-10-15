import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const updatePostSchema = z.object({
  title: z.string().min(1, 'Title is required').optional(),
  content: z.string().min(1, 'Content is required').optional(),
  slug: z.string().min(1, 'Slug is required').regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Invalid slug format').optional(),
  categoryId: z.number().int().positive().optional(),
  tagIds: z.array(z.number().int().positive()).optional(),
});


export async function GET(request: Request, { params }: { params: { slug: string } }) {
  try {
    const post = await prisma.blogPost.findUnique({
      where: { slug: params.slug },
      include: { categories: true, tags: true },
    });

    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }

    return NextResponse.json(post);
  } catch (error) {
    console.error(`Error fetching post with slug ${params.slug}:`, error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PATCH(request: Request, { params }: { params: { slug: string } }) {
    try {
        const body = await request.json();
        const validation = updatePostSchema.safeParse(body);

        if (!validation.success) {
            return NextResponse.json(validation.error.errors, { status: 400 });
        }

        const { title, content, slug, categoryId, tagIds } = validation.data;

        const updatedPost = await prisma.blogPost.update({
            where: { slug: params.slug },
            data: {
                title,
                content,
                slug,
                categories: categoryId ? { set: [{ id: categoryId }] } : undefined,
                tags: tagIds ? { set: tagIds.map(id => ({ id })) } : undefined,
            },
        });

        return NextResponse.json(updatedPost);
    } catch (error) {
        console.error(`Error updating post with slug ${params.slug}:`, error);
        if (error instanceof Error && error.message.includes('Record to update not found')) {
            return NextResponse.json({ error: 'Post not found' }, { status: 404 });
        }
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function DELETE(request: Request, { params }: { params: { slug: string } }) {
    try {
        await prisma.blogPost.delete({
            where: { slug: params.slug },
        });

        return new NextResponse(null, { status: 204 }); // No Content
    } catch (error) {
        console.error(`Error deleting post with slug ${params.slug}:`, error);
        if (error instanceof Error && error.message.includes('Record to delete does not exist')) {
            return NextResponse.json({ error: 'Post not found' }, { status: 404 });
        }
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
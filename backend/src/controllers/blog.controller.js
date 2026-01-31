const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

/**
 * Get all blog posts with filters
 * @route GET /api/blog
 */
exports.getAllPosts = async (req, res, next) => {
  try {
    const { category, published = 'true', limit, offset = 0 } = req.query;

    const where = {
      published: published === 'true',
    };

    if (category) {
      where.category = category;
    }

    const posts = await prisma.blogPost.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: limit ? parseInt(limit) : undefined,
      skip: parseInt(offset),
    });

    const total = await prisma.blogPost.count({ where });

    res.json({
      success: true,
      data: posts,
      pagination: {
        total,
        offset: parseInt(offset),
        limit: limit ? parseInt(limit) : total,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get a single blog post by slug
 * @route GET /api/blog/:slug
 */
exports.getPostBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;

    const post = await prisma.blogPost.findUnique({
      where: { slug },
    });

    if (!post) {
      return res.status(404).json({
        success: false,
        error: 'Blog post not found',
      });
    }

    // Increment view count
    await prisma.blogPost.update({
      where: { slug },
      data: { views: { increment: 1 } },
    });

    res.json({
      success: true,
      data: { ...post, views: post.views + 1 },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get blog categories with post counts
 * @route GET /api/blog/categories
 */
exports.getCategories = async (req, res, next) => {
  try {
    const categories = await prisma.blogPost.groupBy({
      by: ['category'],
      where: { published: true },
      _count: true,
    });

    res.json({
      success: true,
      data: categories.map(cat => ({
        category: cat.category,
        count: cat._count,
      })),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new blog post (admin only)
 * @route POST /api/blog
 */
exports.createPost = async (req, res, next) => {
  try {
    const {
      slug,
      title,
      excerpt,
      content,
      coverImage,
      category,
      tags,
      author,
      readTime,
      published,
    } = req.body;

    // Check if slug already exists
    const existing = await prisma.blogPost.findUnique({
      where: { slug },
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        error: 'A blog post with this slug already exists',
      });
    }

    const post = await prisma.blogPost.create({
      data: {
        slug,
        title,
        excerpt,
        content,
        coverImage,
        category,
        tags: tags || [],
        author: author || 'MentrAI Team',
        readTime: parseInt(readTime),
        published: published || false,
      },
    });

    res.status(201).json({
      success: true,
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update a blog post (admin only)
 * @route PUT /api/blog/:id
 */
exports.updatePost = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const post = await prisma.blogPost.update({
      where: { id },
      data: updateData,
    });

    res.json({
      success: true,
      data: post,
    });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        success: false,
        error: 'Blog post not found',
      });
    }
    next(error);
  }
};

/**
 * Delete a blog post (admin only)
 * @route DELETE /api/blog/:id
 */
exports.deletePost = async (req, res, next) => {
  try {
    const { id } = req.params;

    await prisma.blogPost.delete({
      where: { id },
    });

    res.json({
      success: true,
      message: 'Blog post deleted successfully',
    });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        success: false,
        error: 'Blog post not found',
      });
    }
    next(error);
  }
};

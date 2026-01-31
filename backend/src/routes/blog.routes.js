const express = require('express');
const router = express.Router();
const blogController = require('../controllers/blog.controller');
const adminAuth = require('../middleware/adminAuth');
const auth = require('../middleware/auth');

/**
 * @swagger
 * components:
 *   schemas:
 *     BlogPost:
 *       type: object
 *       required:
 *         - slug
 *         - title
 *         - excerpt
 *         - content
 *         - category
 *         - readTime
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *         slug:
 *           type: string
 *         title:
 *           type: string
 *         excerpt:
 *           type: string
 *         content:
 *           type: string
 *         coverImage:
 *           type: string
 *         category:
 *           type: string
 *           enum: [IA_STRATEGY, SALES_ENABLEMENT, PRODUCTIVIDAD, ONBOARDING, GENERAL]
 *         tags:
 *           type: array
 *           items:
 *             type: string
 *         author:
 *           type: string
 *         readTime:
 *           type: integer
 *         published:
 *           type: boolean
 *         views:
 *           type: integer
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /api/blog:
 *   get:
 *     summary: Get all blog posts
 *     tags: [Blog]
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *           enum: [IA_STRATEGY, SALES_ENABLEMENT, PRODUCTIVIDAD, ONBOARDING, GENERAL]
 *         description: Filter by category
 *       - in: query
 *         name: published
 *         schema:
 *           type: boolean
 *           default: true
 *         description: Filter by published status
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Number of posts to return
 *       - in: query
 *         name: offset
 *         schema:
 *           type: integer
 *           default: 0
 *         description: Number of posts to skip
 *     responses:
 *       200:
 *         description: List of blog posts
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/BlogPost'
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     total:
 *                       type: integer
 *                     offset:
 *                       type: integer
 *                     limit:
 *                       type: integer
 */
router.get('/', blogController.getAllPosts);

/**
 * @swagger
 * /api/blog/categories:
 *   get:
 *     summary: Get blog categories with post counts
 *     tags: [Blog]
 *     responses:
 *       200:
 *         description: List of categories
 */
router.get('/categories', blogController.getCategories);

/**
 * @swagger
 * /api/blog/{slug}:
 *   get:
 *     summary: Get a blog post by slug
 *     tags: [Blog]
 *     parameters:
 *       - in: path
 *         name: slug
 *         required: true
 *         schema:
 *           type: string
 *         description: The blog post slug
 *     responses:
 *       200:
 *         description: Blog post details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/BlogPost'
 *       404:
 *         description: Blog post not found
 */
router.get('/:slug', blogController.getPostBySlug);

/**
 * @swagger
 * /api/blog:
 *   post:
 *     summary: Create a new blog post (admin only)
 *     tags: [Blog]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/BlogPost'
 *     responses:
 *       201:
 *         description: Blog post created successfully
 *       400:
 *         description: Invalid input or slug already exists
 *       401:
 *         description: Unauthorized
 */
router.post('/', auth, adminAuth, blogController.createPost);

/**
 * @swagger
 * /api/blog/{id}:
 *   put:
 *     summary: Update a blog post (admin only)
 *     tags: [Blog]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The blog post ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/BlogPost'
 *     responses:
 *       200:
 *         description: Blog post updated successfully
 *       404:
 *         description: Blog post not found
 *       401:
 *         description: Unauthorized
 */
router.put('/:id', auth, adminAuth, blogController.updatePost);

/**
 * @swagger
 * /api/blog/{id}:
 *   delete:
 *     summary: Delete a blog post (admin only)
 *     tags: [Blog]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The blog post ID
 *     responses:
 *       200:
 *         description: Blog post deleted successfully
 *       404:
 *         description: Blog post not found
 *       401:
 *         description: Unauthorized
 */
router.delete('/:id', auth, adminAuth, blogController.deletePost);

module.exports = router;

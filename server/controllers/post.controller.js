import Post from '../models/post';
import cuid from 'cuid';
import slug from 'limax';
import sanitizeHtml from 'sanitize-html';

/**
 * Get all posts
 * @param req
 * @param res
 * @returns void
 */
export async function getPosts(req, res) {
  const posts = await Post.find().sort('-dateAdded');
  res.json({ posts });
}

/**
 * Save a post
 * @param req
 * @param res
 * @returns void
 */
export async function addPost(req, res) {
  if (!req.body?.post?.name || !req.body.post.title || !req.body.post.content) {
    return res.status(403).end();
  }

  const newPost = new Post(req.body.post);

  // Let's sanitize inputs
  newPost.title = sanitizeHtml(newPost.title);
  newPost.name = sanitizeHtml(newPost.name);
  newPost.content = sanitizeHtml(newPost.content);

  newPost.slug = slug(newPost.title.toLowerCase(), { lowercase: true });
  newPost.cuid = cuid();
  const saved = await newPost.save();
  return res.json({ post: saved });
}

/**
 * Get a single post
 * @param req
 * @param res
 * @returns void
 */
export async function getPost(req, res) {
  const post = await Post.findOne({ cuid: req.params.cuid });
  res.json({ post });
}

/**
 * Delete a post
 * @param req
 * @param res
 * @returns void
 */
export async function deletePost(req, res) {
  const post = await Post.findOne({ cuid: req.params.cuid });
  await post.deleteOne();
  res.status(200).end();
}

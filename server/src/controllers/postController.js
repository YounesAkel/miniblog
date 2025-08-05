const Post = require('../models/Post');
const slugify = require('../utils/slugify');

exports.createPost = async (req, res) => {
  try {
    let slug = slugify(req.body.title);
    const exists = await Post.findOne({ slug });
    if (exists) return res.status(400).json({ error: 'Slug already exists' });
    const post = new Post({ ...req.body, slug });
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ...existing code...
exports.getPosts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 6;
    const skip = (page - 1) * limit;

    // Build your filter (e.g., status, tags)
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.tags) filter.tags = req.query.tags;

    // Get total count
    const total = await Post.countDocuments(filter);

    // Get paginated posts
    const posts = await Post.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({ posts, total });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getPostBySlug = async (req, res) => {
  try {
    const post = await Post.findOne({ slug: req.params.slug });
    if (!post) return res.status(404).json({ error: 'Not found' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updatePost = async (req, res) => {
  try {
    const updated = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deletePost = async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

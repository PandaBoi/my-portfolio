# Blog Auto-Discovery System

This blog system automatically discovers and displays markdown files placed in the appropriate folders. No code changes required!

## 📁 Folder Structure

```
public/blog/
├── machine-learning/    # ML, AI, research posts
├── projects/           # Technical project breakdowns
├── thoughts/          # Industry insights, opinions
└── [new-folder]/      # Add new categories as needed
```

## ✍️ Adding New Blog Posts

### Step 1: Create Your Markdown File

Create a `.md` file in the appropriate folder with frontmatter metadata:

**The system will automatically discover your new post!**

```markdown
---
title: "Your Blog Post Title"
date: "2024-01-20"
topics: ["tag1", "tag2", "tag3"]
excerpt: "Brief description of your post (will appear in previews)"
readTime: "5 min read"
---

# Your Blog Post Title

Your content goes here...

## Section Headers

- Bullet points
- **Bold text**
- *Italic text*
- `code snippets`

```javascript
function example() {
  return "Code blocks work too!";
}
```

Images and videos are supported:
![Alt text](./images/your-image.jpg)

<video controls>
  <source src="./videos/demo.mp4" type="video/mp4">
</video>
```

### Step 2: Update the Index (Optional)

For development, the blog index is automatically regenerated on build. If you want to manually update it:

```bash
npm run blog:index
```

### Step 3: That's It!

The system will automatically:
- ✅ Discover your new post from the filesystem
- ✅ Parse the frontmatter metadata
- ✅ Display it in all three view modes (Date/Topic/Directory)
- ✅ Generate the full post page with markdown rendering
- ✅ Calculate read time if not provided
- ✅ Extract excerpt if not provided

**No hardcoding or manual file lists required!**

## 📋 Frontmatter Fields

| Field | Required | Description | Example |
|-------|----------|-------------|---------|
| `title` | ✅ | Post title | `"Understanding React Hooks"` |
| `date` | ✅ | Publication date | `"2024-01-20"` |
| `topics` | ✅ | Array of tags | `["react", "hooks", "javascript"]` |
| `excerpt` | ✅ | Brief description | `"A guide to React hooks..."` |
| `readTime` | ⚪ | Estimated read time | `"5 min read"` |

## 🎨 Supported Content

### Text Formatting
- **Bold**, *italic*, `inline code`
- Headers (H1-H6)
- Lists (bulleted and numbered)
- Blockquotes
- Horizontal rules

### Code
- Inline `code`
- Fenced code blocks with syntax highlighting
- Multiple languages supported

### Media
- Images (jpg, png, gif, webp)
- Videos (mp4, webm)
- Embedded content (YouTube, etc.)

### Advanced
- Tables
- Links (internal and external)
- HTML elements when needed

## 🚀 Adding New Categories

To add a new blog category:

1. **Create folder**: `public/blog/your-new-category/`
2. **Update config**: Add to `src/utils/blogDiscovery.ts`:

```typescript
export const blogFolders: BlogFolder[] = [
  // ... existing folders
  {
    name: "Your Category Name",
    slug: "your-new-category",
    description: "Description of this category",
    color: "#your-color"
  }
];
```

## 💡 Tips

### Writing Great Posts
- **Clear titles**: Descriptive and searchable
- **Good excerpts**: Compelling 1-2 sentence summaries
- **Relevant topics**: Help with discoverability
- **Consistent dates**: Use YYYY-MM-DD format

### Performance
- **Optimize images**: Use WebP format when possible
- **Reasonable file sizes**: Keep posts under 50KB for fast loading
- **Descriptive filenames**: Use kebab-case (my-blog-post.md)

### SEO
- **Descriptive URLs**: Filename becomes the URL slug
- **Good metadata**: Title and excerpt are used for previews
- **Topic tags**: Help with categorization and discovery

## 🔧 Technical Details

The auto-discovery system:
1. **Scans** the `/public/blog/` directory structure
2. **Parses** frontmatter using `gray-matter`
3. **Caches** post metadata for performance
4. **Renders** markdown with `react-markdown` and `remark-gfm`
5. **Sorts** posts by date (newest first)

No build step required - just add files and they appear!

---

Happy blogging! 🎉

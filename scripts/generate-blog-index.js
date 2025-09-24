#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const BLOG_DIR = path.join(__dirname, '../public/blog');
const INDEX_FILE = path.join(BLOG_DIR, 'index.json');

function generateBlogIndex() {
  const index = {};

  try {
    // Read all directories in the blog folder
    const folders = fs.readdirSync(BLOG_DIR, { withFileTypes: true })
      .filter(dirent => dirent.isDirectory())
      .map(dirent => dirent.name);

    // For each folder, find all .md files
    folders.forEach(folder => {
      const folderPath = path.join(BLOG_DIR, folder);
      try {
        const files = fs.readdirSync(folderPath)
          .filter(file => file.endsWith('.md'))
          .sort();

        if (files.length > 0) {
          index[folder] = files;
        }
      } catch (error) {
        console.warn(`Could not read folder ${folder}:`, error.message);
      }
    });

    // Write the index file
    fs.writeFileSync(INDEX_FILE, JSON.stringify(index, null, 2));
    console.log('✅ Blog index generated successfully!');
    console.log('📁 Found folders:', Object.keys(index));
    console.log('📝 Total posts:', Object.values(index).flat().length);

  } catch (error) {
    console.error('❌ Error generating blog index:', error.message);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  generateBlogIndex();
}

module.exports = generateBlogIndex;

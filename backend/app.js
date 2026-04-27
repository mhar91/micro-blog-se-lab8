const express = require('express');
const fs = require('fs');
const bodyParser = require('body-parser');
const PostFactory = require('./models/PostFactory');
const { TagFilter, AuthorFilter, DateRangeFilter } = require('./services/filters');
const { Comment, CommentThread } = require('./models/Comment');

const app = express();
app.use(bodyParser.json());

let posts = []; 

app.get('/posts', (req, res) => {
  const { filterType, filterValue } = req.query;
  let result = posts;

  if (filterType) {
    let filter;
    switch (filterType) {
      case 'tag': filter = new TagFilter(filterValue); break;
      case 'author': filter = new AuthorFilter(filterValue); break;
      case 'date': filter = new DateRangeFilter(filterValue); break;
    }
    result = filter.apply(result);
  }
  res.json(result);
});

app.post('/posts', (req, res) => {
  const { type, title, content, author, tags } = req.body;
  const post = PostFactory.create(type, title, content, author, tags);
  posts.push(post);
  res.json(post);
});

app.get('/posts/:id', (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  res.json(post);
});

app.post('/posts/:id/comments', (req, res) => {
  const { text, author } = req.body;
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (!post.comments) post.comments = new CommentThread();
  post.comments.add(new Comment(text, author));
  res.json(post.comments.render());
});

app.listen(3000, () => console.log('Backend running on http://localhost:3000'));

class PostFilter {
  apply(posts) { return posts; }
}

class TagFilter extends PostFilter {
  constructor(tag) { super(); this.tag = tag; }
  apply(posts) { return posts.filter(p => p.tags.includes(this.tag)); }
}

class AuthorFilter extends PostFilter {
  constructor(author) { super(); this.author = author; }
  apply(posts) { return posts.filter(p => p.author === this.author); }
}

class DateRangeFilter extends PostFilter {
  constructor(date) { super(); this.date = date; }
  apply(posts) { return posts.filter(p => p.date === this.date); }
}

module.exports = { TagFilter, AuthorFilter, DateRangeFilter };

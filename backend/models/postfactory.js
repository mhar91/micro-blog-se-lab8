let idCounter = 1;

class Post {
  constructor(title, content, author, tags) {
    this.id = idCounter++;
    this.title = title;
    this.content = content;
    this.author = author;
    this.tags = tags || [];
    this.comments = null;
  }
}

class RecipePost extends Post {
  constructor(title, content, author, tags, ingredients) {
    super(title, content, author, tags);
    this.ingredients = ingredients;
  }
}

class PortfolioPost extends Post {
  constructor(title, content, author, tags, projectLink) {
    super(title, content, author, tags);
    this.projectLink = projectLink;
  }
}

class PostFactory {
  static create(type, title, content, author, tags) {
    switch (type) {
      case 'recipe': return new RecipePost(title, content, author, tags, []);
      case 'portfolio': return new PortfolioPost(title, content, author, tags, '');
      default: return new Post(title, content, author, tags);
    }
  }
}

module.exports = PostFactory;

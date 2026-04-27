class CommentComponent {
  render() {}
}

class Comment extends CommentComponent {
  constructor(text, author) {
    super();
    this.text = text;
    this.author = author;
  }
  render() {
    return `${this.author}: ${this.text}`;
  }
}

class CommentThread extends CommentComponent {
  constructor() {
    super();
    this.children = [];
  }
  add(comment) {
    this.children.push(comment);
  }
  render() {
    return this.children.map(c => c.render()).join('\n');
  }
}

module.exports = { Comment, CommentThread };

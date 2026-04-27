Patterns applied:

-Factory Method
Implemented in backend/models/PostFactory.js
Used to create different post types (BlogPost, RecipePost, PortfolioPost).
Solves Joomla’s issue of duplicated rendering logic.

-Composite
Implemented in backend/models/Comment.js
Enables threaded/nested comments with a uniform render() method.
Fixes Joomla’s weak handling of comment threads.

-Strategy
Implemented in backend/services/filters.js
Provides flexible filtering of posts by tag, author, or date.
Replaces Joomla’s hardcoded if/else filtering logic.
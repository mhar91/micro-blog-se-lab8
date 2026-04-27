Project Title & Description
Mini Blog CMS  
A lightweight blogging platform built for Lab 8, scoped to be achievable in ~90 minutes of focused coding.

This project connects to my previous analysis of Joomla, addressing missing or weak design patterns in real CMS systems.

Tech Stack
Backend: Node.js + Express
Persistence: JSON file (in‑memory option available)
Frontend: HTML + Vanilla JS
Optional Deployment: Render / Vercel / Netlify

Connection to Lab 5–7
I analyzed Joomla and identified architectural issues such as duplicated rendering logic, hardcoded filtering, and weak comment handling.
This mini‑project deliberately fixes those gaps by applying missing design patterns.

Features
Create, read, update, delete posts
Categories/tags on posts
Comments (threaded via Composite pattern)
Simple admin surface (password protected form)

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

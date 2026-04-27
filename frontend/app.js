async function loadPosts() {
  const res = await fetch('http://localhost:3000/posts');
  const posts = await res.json();
  document.getElementById('posts').innerHTML =
    posts.map(p => `<h2>${p.title}</h2><p>${p.content}</p>`).join('');
}

loadPosts();

import { Link, useLoaderData } from "@remix-run/react";
import { articles } from "../../articles/index.js";
import PostDate from "../post-date";

export const meta = () => [
  { title: "Blog | MLAI framework sandbox" },
  { name: "viewport", content: "width=device-width, initial-scale=1" },
];

export function loader() {
  return articles.map(({ slug, title, description, author, date, main }) => ({
    slug, title, description, author: author.name, date, main,
  }));
}

export default function ArticleList() {
  const posts = useLoaderData();
  return (
    <>
      <h1>Blog</h1>
      {posts.length === 0 && <p>No articles yet.</p>}
      {posts.map(post => (
        <article className="summary" key={post.slug}>
          {post.main && <img src={post.main.url} alt={post.main.alt} />}
          <h2><Link reloadDocument to={`/blog/${post.slug}/`}>{post.title}</Link></h2>
          <small><PostDate day={post.date} /> · {post.author}</small>
          <p>{post.description}</p>
        </article>
      ))}
    </>
  );
}

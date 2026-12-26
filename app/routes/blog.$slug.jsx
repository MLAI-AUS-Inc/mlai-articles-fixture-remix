import { Link, useLoaderData } from "@remix-run/react";
import { articles } from "../../articles/index.js";
import PostDate from "../post-date";

export function loader({ params }) {
  const post = articles.find(post => post.slug === params.slug);
  if (!post) throw new Response("Not found", { status: 404 });
  return post;
}

export function meta({ data }) {
  if (!data) return [];
  return [
    { title: data.seo_title || data.title },
    { name: "viewport", content: "width=device-width, initial-scale=1" },
    { name: "description", content: data.description },
    { name: "author", content: data.author.name },
    { property: "og:type", content: "article" },
    { property: "og:title", content: data.title },
    { property: "og:description", content: data.description },
    ...(data.main ? [
      { property: "og:image", content: data.main.absolute },
      { property: "og:image:alt", content: data.main.alt },
    ] : []),
  ];
}

export default function Article() {
  const { title, description, date, updated, author, topics, main, html } = useLoaderData();
  return (
    <article>
      <header>
        <h1>{title}</h1>
        <p>{description}</p>
        <div className="byline">
          {author.picture && <img src={author.picture} alt="" width="48" height="48" />}
          <div>
            By {author.link ? <a href={author.link}>{author.name}</a> : author.name}
            {author.role && `, ${author.role}`}
            <br />
            <small>
              <PostDate day={date} />
              {updated && <> · Updated <PostDate day={updated} /></>}
              {topics.length > 0 && ` · ${topics.join(", ")}`}
            </small>
          </div>
        </div>
      </header>
      {main && (
        <figure>
          <img src={main.url} width={main.width} height={main.height} alt={main.alt} />
          {main.caption && <figcaption>{main.caption}</figcaption>}
        </figure>
      )}
      <div className="body" dangerouslySetInnerHTML={{ __html: html }} />
      {author.bio && <footer><strong>{author.name}</strong><p>{author.bio}</p></footer>}
      <Link reloadDocument to="/blog/">Back to blog</Link>
    </article>
  );
}

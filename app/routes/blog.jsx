import { Link, Outlet, useParams } from "@remix-run/react";
import styles from "../blog.css?url";

export const links = () => [{ rel: "stylesheet", href: styles }];

export default function Blog() {
  const { slug } = useParams();
  return (
    <main className="blog">
      <nav>
        <Link to="/" reloadDocument>MLAI framework sandbox</Link>
        {slug && <> / <Link reloadDocument to="/blog/">Blog</Link></>}
      </nav>
      <Outlet />
    </main>
  );
}

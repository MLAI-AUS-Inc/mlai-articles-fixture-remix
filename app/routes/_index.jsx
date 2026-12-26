import { Link } from "@remix-run/react";

export const meta = () => [{ title: "MLAI framework sandbox" }];

export default function Home() {
  return (
    <main>
      <h1>MLAI framework sandbox</h1>
      <p>A website used to verify one-click article preparation.</p>
      <Link to="/blog/" reloadDocument>Blog</Link>
    </main>
  );
}

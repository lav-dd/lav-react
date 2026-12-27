import "#lib/fonts.css";
import "#lib/lav.css";
import "./samples.css";
import type { ReactNode } from "react";
import { Link as RouterLink, Links, Meta, Outlet, Scripts } from "react-router";
import { Link, type LinkComponentProps, LinkProvider } from "#lib";

const pages = Object.keys(import.meta.glob("./routes/*.tsx"))
  .map((path) => path.slice("./routes/".length, -".tsx".length))
  .filter((name) => name !== "home");

const AppLink = ({ href, ...rest }: LinkComponentProps) => <RouterLink to={href} {...rest} />;

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.svg" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <LinkProvider component={AppLink}>
      <nav className="sample-nav" aria-label="見本">
        {pages.map((page) => (
          <Link key={page} href={`/${page}`}>
            {page}
          </Link>
        ))}
      </nav>
      <main className="sample">
        <Outlet />
      </main>
    </LinkProvider>
  );
}

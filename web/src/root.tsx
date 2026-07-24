import { Meta, Links, Outlet, Scripts } from "react-router"

import { Navbar } from "./components/navbar"
import { DevStyleXInject } from "./dev-stylex-inject"

import "./style.css"

export default function App() {
  return (
    <html lang="en">
      <head>
        <Meta />
        <Links />
        <DevStyleXInject cssHref="/stylex.css" />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
        <Navbar />
        <main>
          <Outlet />
        </main>
        <Scripts />
      </body>
    </html>
  )
}

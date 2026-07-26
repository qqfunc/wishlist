import * as stylex from "@stylexjs/stylex"
import { Meta, Links, Outlet, Scripts } from "react-router"

import { DevStyleXInject } from "./dev-stylex-inject"

const styles = stylex.create({ root: { isolation: "isolate", position: "relative" } })

export default function App() {
  return (
    <html lang="en">
      <head>
        <Meta />
        <Links />
        <DevStyleXInject cssHref="/stylex.css" />
      </head>
      <body {...stylex.props(styles.root)}>
        <Outlet />
        <Scripts />
      </body>
    </html>
  )
}

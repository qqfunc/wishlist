import { Button } from "@heroui/react"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  container: {
    display: "flex",
    flexDirection: "column",
    minHeight: "calc(100vh - 4rem)",
    alignItems: "center",
    justifyContent: "center",
    gap: "1rem",
    padding: "2rem",
  },
  title: { fontSize: "2.25rem", fontWeight: "bold" },
})

export default function Home() {
  return (
    <div {...stylex.props(styles.container)}>
      <h1 {...stylex.props(styles.title)}>Welcome to Wishlist</h1>
      <p className="text-slate-600 dark:text-slate-400 text-center max-w-md">
        Create, organize, and share your favorite items and wishlists with friends and family.
      </p>
      <Button
        variant="primary"
        className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium shadow"
        onClick={() => alert("Welcome to Wishlist!")}
      >
        Get Started
      </Button>
    </div>
  )
}

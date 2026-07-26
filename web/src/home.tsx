import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontSize: "2.25rem", fontWeight: "bold" },
})

export default function Home() {
  return (
    <div {...stylex.props(styles.container)}>
      <h1 {...stylex.props(styles.title)}>Hello World!</h1>
    </div>
  )
}

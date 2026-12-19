import type { ReactNode } from "react"
import styles from "./FloatingPanel.module.css"

type Props = {
  label: string
  children: ReactNode
}

// 選択中のメンバーや指定日など、今の表示を決めている条件を、スクロールしても見えるよう画面の下に浮かせる欄。
// ページの最後に置き、最後までスクロールしたときは内容の下に収めて、最後の行を隠さないようにする。
export function FloatingPanel({ label, children }: Props) {
  return <section className={styles.panel} aria-label={label}>{children}</section>
}

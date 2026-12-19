import { Link } from "react-router"
import { FloatingPanel } from "./FloatingPanel"
import styles from "./SelectedDatePanel.module.css"

type Props = {
  // 指定日に何を表示しているかを表す文。
  message: string
  // 日付の指定をなくすリンクの文字と、移動先のクエリパラメータ。
  clearLabel: string
  clearSearch: string
}

// 日付を指定していることを表す欄。ランキングとタイムラインの間を移動しても日付は引き継がれるため、
// 今日時点の表示と勘違いしないよう、両方の画面で常に見えるようにする。
export function SelectedDatePanel({ message, clearLabel, clearSearch }: Props) {
  return (
    <FloatingPanel label="指定中の日付">
      <div className={styles.content}>
        <p className={styles.message}>{message}</p>
        <Link to={{ search: clearSearch }} replace className={styles.clearLink}>{clearLabel}</Link>
      </div>
    </FloatingPanel>
  )
}

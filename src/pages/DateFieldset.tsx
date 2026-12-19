import type { ReactNode } from "react"
import { createDateFromSelection } from "../utils/createDateFromSelection"
import { getDateSelectOptions } from "../utils/getDateSelectOptions"

type Props = {
  // nullは日付を指定していないことを表す。先に年を選ぶまで、月と日は選べない。
  date: Date | null
  // 日付の選択肢に出す最も古い日付。
  minDate: Date
  today: Date
  onSelect: (date: Date) => void
  // 日付の指定をなくすリンクなど、プルダウンの後に置くもの。
  children?: ReactNode
}

// 日付を年・月・日のプルダウンで選ぶ欄。ランキングとタイムラインで同じ選び方にする。
export function DateFieldset({ date, minDate, today, onSelect, children }: Props) {
  // 日付を指定していない場合は、年を選ぶとその年の1月1日になるようにする。
  const baseDate = date ?? new Date(today.getFullYear(), 0, 1)
  const year = baseDate.getFullYear()
  const month = baseDate.getMonth() + 1
  const day = baseDate.getDate()
  const { years, months, days } = getDateSelectOptions(baseDate, minDate, today)

  function selectDate(year: number, month: number, day: number) {
    onSelect(createDateFromSelection(year, month, day, minDate, today))
  }

  const dateSelects = [
    { label: "年", value: year, options: years, onChange: (value: number) => selectDate(value, month, day) },
    { label: "月", value: month, options: months, onChange: (value: number) => selectDate(year, value, day) },
    { label: "日", value: day, options: days, onChange: (value: number) => selectDate(year, month, value) },
  ]

  return (
    <fieldset>
      <legend>日付</legend>
      {dateSelects.map((dateSelect) => (
        <span key={dateSelect.label}>
          <select
            aria-label={dateSelect.label}
            value={date ? dateSelect.value : ""}
            disabled={!date && dateSelect.label !== "年"}
            onChange={(event) => dateSelect.onChange(Number(event.target.value))}
          >
            {!date && <option value="" disabled>--</option>}
            {dateSelect.options.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          {dateSelect.label}
        </span>
      ))}
      {children}
    </fieldset>
  )
}

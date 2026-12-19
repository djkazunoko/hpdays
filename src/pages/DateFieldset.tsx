import type { ReactNode } from "react"
import { createDateFromSelection } from "../utils/createDateFromSelection"
import { getDateSelectOptions } from "../utils/getDateSelectOptions"

type DateSelectsProps = {
  date: Date
  // 日付の選択肢に出す最も古い日付。
  minDate: Date
  today: Date
  onSelect: (date: Date) => void
}

type Props = Omit<DateSelectsProps, "date"> & {
  legend?: string
  // nullの場合は日付を指定していないことを表し、プルダウンを表示しない。
  date: Date | null
  // 日付を指定するリンクや、今日に戻すリンクなど、プルダウンの後に置くもの。
  children?: ReactNode
}

function DateSelects({ date, minDate, today, onSelect }: DateSelectsProps) {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const { years, months, days } = getDateSelectOptions(date, minDate, today)

  function selectDate(year: number, month: number, day: number) {
    onSelect(createDateFromSelection(year, month, day, minDate, today))
  }

  const dateSelects = [
    { label: "年", value: year, options: years, onChange: (value: number) => selectDate(value, month, day) },
    { label: "月", value: month, options: months, onChange: (value: number) => selectDate(year, value, day) },
    { label: "日", value: day, options: days, onChange: (value: number) => selectDate(year, month, value) },
  ]

  return dateSelects.map((dateSelect) => (
    <span key={dateSelect.label}>
      <select
        aria-label={dateSelect.label}
        value={dateSelect.value}
        onChange={(event) => dateSelect.onChange(Number(event.target.value))}
      >
        {dateSelect.options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
      {dateSelect.label}
    </span>
  ))
}

// 日付を年・月・日のプルダウンで選ぶ欄。ランキングとタイムラインで同じ選び方にする。
export function DateFieldset({ legend = "日付", date, minDate, today, onSelect, children }: Props) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      {date && <DateSelects date={date} minDate={minDate} today={today} onSelect={onSelect} />}
      {children}
    </fieldset>
  )
}

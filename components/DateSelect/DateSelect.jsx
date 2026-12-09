import React from "react";
import "./DateSelect.css";
import { MONTHS, YEARS } from "../../src/constants/calendar";
import Dropdown from "../Dropdown/Dropdown";

const DateSelect = (props) => {
  const { date, setNewDate, className='' } = props;
  //   const currentDate = {day: date.getDate, month: date.getMonth, year: date.getFullYear};
  return (
    <div className={`data-select ${className}`}>
      <Dropdown
      selected={date.getDate()}
      className='data-select-item'
        isSelect={true}
        onSelect={(day) => {
          const updatedDay = new Date(date);
          updatedDay.setDate(day.id);
          setNewDate(updatedDay);
        }}
        options={Array.from(
          { length: MONTHS[date.getMonth()].daysNumber },
          (_, i) => 1 + i,
        ).map((el) => ({ title: el, id: el }))}
        title={date.getDate()}
      />
      <Dropdown
      selected={date.getMonth()}
      className='data-select-item'
        isSelect={true}
        onSelect={(month) => {
          const updatedMonth = new Date(date);
          if (MONTHS[month.id].daysNumber < date.getDate())
            updatedMonth.setDate(1);
          updatedMonth.setMonth(month.id);
          setNewDate(updatedMonth);
        }}
        options={MONTHS.map((month) => ({id: month.id, title: month.shortTitle}))}
        title={
          MONTHS.find((month) => month.id === date.getMonth())?.shortTitle || "Нет"
        }
      />
      <Dropdown
      selected={date.getFullYear()}
      className='data-select-item'
        isSelect={true}
        onSelect={(year) => {
          const updatedYear = new Date(date);
          updatedYear.setFullYear(year.id);
          setNewDate(updatedYear);
        }}
        options={YEARS.map((el) => ({ title: el, id: el }))}
        title={date.getFullYear()}
      />
    </div>
  );
};

export default DateSelect;

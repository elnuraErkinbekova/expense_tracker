//importing React library for jsx and components
import React from "react";

//imports CSS but as module: so that there are no conflicts with class names
import styles from "./ExpenseDate.module.css";

//functional component that receives props (has to be camel case and same as file name)
const ExpenseDate = (props) => {
	//takes the date object from props
	const expenseDate = props.date;

	//gets the full year from the date object, for example 2024
	const year = expenseDate.getFullYear();

	//converts month into given format. here it is long, meaning like this: January, not jan
	const month = expenseDate.toLocaleString("en-US", { month: "long" });

	// gets day of the month in given 2-digit format: so, like this: 01, 02, 12
	const day = expenseDate.toLocaleString("en-US", { day: "2-digit" });

	//this whole component will return stuff below and will be used in other files
	return (
		/* main container for the ExpenseDate component: there should always be one parent,
		otherwise react will not work */
		<div className={styles["expense-date"]}>
			{/* this div displays the day */}
			<div className={styles["expense-date__day"]}>{day}</div>

			{/* this div displays the month */}
			<div className={styles["expense-date__month"]}>{month}</div>

			{/* this div displays the year */}
			<div className={styles["expense-date__year"]}>{year}</div>
		</div>
	);
};

//exports the component so it can be used in other files
export default ExpenseDate;
//importing React and useState hook for managing components state
import React, { useState } from "react";

//importing CSS but as module: so that there are no conflicts with class names
import styles from "./ExpenseForm.module.css";

//importing Button component
import Button from "../ui/Button";

//functional component that receives props
const ExpenseForm = ({ onGet }) => {
	//state object that stores all input values together: title price data
	const [userInputs, setUserInputs] = useState({
		title: "",
		price: "",
		date: "",
	});

	//handler function that updates state when any input changes
	const InputChangeHandler = (e) => {
		//this if else checks which input triggered the event using target name

		//if title changed
		if (e.target.name === "title") {
			setUserInputs({
				//copies existing state values
				...userInputs,
				//updates only title
				title: e.target.value,
			});
		} else if (e.target.name === "price") { //if price changed
			setUserInputs({
				//copies existing state values
				...userInputs,
				//updates only price
				price: e.target.value,
			});
		} else if (e.target.name === "date") { //if date changed
			setUserInputs({
				//copies existing state values
				...userInputs,
				//updates only date
				date: e.target.value,
			});
		}
	};

	//handler function that when form is submitted
	const submitHandler = (e) => {
		e.preventDefault(); //prevents page reload like browsers do on default

		//sends data back to parent component using onGet function
		onGet({
			title: userInputs.title,
			price: userInputs.price,
			// converts string date into real JavaScript Date object
			date: new Date(userInputs.date),
		});
	};

	/* returns the whole component */
	return (
		/* form element that handles submission */
		<form onSubmit={submitHandler}>
			{/* div container for all input fields */}
			<div className={styles["new-expense__controls"]}>
				{/* title input field */}
				<div className={styles["new-expense__control"]}>
					<label>Title</label>
					<input name="title" type="text" onChange={InputChangeHandler} />
				</div>

				{/* price input field */}
				<div className={styles["new-expense__control"]}>
					<label>Price</label>
					<input name="price" type="number" onChange={InputChangeHandler} />
				</div>

				{/* date input field */}
				<div className={styles["new-expense__control"]}>
					<label>Date</label>
					<input name="date" type="date" onChange={InputChangeHandler} />
				</div>

				{/* div for button  */}
				<div className={styles["new-expense__actions"]}>
					{/* form action button  */}
					<Button>Add Expense</Button>
				</div>
			</div>
		</form>
	);
};

// exports component so it can be used in other files
export default ExpenseForm

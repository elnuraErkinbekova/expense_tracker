//importing React library for jsx and components
import React from "react";

//importing ExpenseForm component
import ExpenseForm from "./ExpenseForm";

//importing CSS but as module: so that there are no conflicts with class names
import styles from "./NewExpense.module.css";

//importing Card component
import Card from "../ui/Card";

//functional component that receives props
const NewExpenses = (props) => {

	//handler function that receives expense data from ExpenseForm
	const getExpenseHandler = (expense) => {

		//creates a new object by copying expense and adding a unique id to it
		const expenseWithId = {
			...expense, //copy expense
			id: Math.random().toString() //random id
		};

		//sends the new expense object up to the parent component
		props.onAdd(expenseWithId);
	};

	// returns a whole component
	return (
		/* Card wrapper */
		<Card className={styles["new-expense"]}>

			{/* renders ExpenseForm and passes handler function as prop */}
			<ExpenseForm onGet={getExpenseHandler} />

		</Card>
	);
};

//exports component so it can be used in other files
export default NewExpenses;
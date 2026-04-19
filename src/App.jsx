//importing useState hook for managing component state
import { useState } from "react";

//importing CSS but as module: so that there are no conflicts with class names
import styles from "./App.module.css";

//importing Expenses component
import Expenses from "./components/expenses/Expenses";

//importing NewExpenses component
import NewExpenses from "./components/newExpense/NewExpenses";

//dummy data used to show in the app before user adds real data, before there is backend
const DUMMY_EXPENSES = [
	// id title price date for each expense
	{
		id: 1,
		title: "Cola",
		price: 100,
		date: new Date(2025, 1, 12),
	},
	{
		id: 2,
		title: "Carpet",
		price: 2500,
		date: new Date(2026, 10, 9),
	},
	{
		id: 3,
		title: "Sofa",
		price: 10330,
		date: new Date(2024, 3, 6),
	},
];

//main App component that has everything we see
function App() {

	//state that holds all expenses, initially set to dummy data
	const [expenses, setExpenses] = useState(DUMMY_EXPENSES);

	//handler function that adds a new expense to the existing list
	const addExpenseHandler = (expense) => {

		//updates state by creating a new array and new expense is added at the beginning
		return setExpenses([expense, ...expenses]);
	};

	//return the whole app
	return (
		/* main wrapper of the whole app */
		<div className={styles.App}>

			{/* component for adding new expense, receives function as prop */}
			<NewExpenses onAdd={addExpenseHandler} />

			{/* component that displays list of expenses */}
			<Expenses expenses={expenses} />

		</div>
	);
}

//exports App so it can be rendered in index.jsx
export default App;
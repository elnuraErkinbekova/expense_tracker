//importing Card component
import Card from "../ui/Card";

//importing ExpenseItem component
import ExpenseItem from "./ExpenseItem";

//importing CSS but as module: so that there are no conflicts with class names
import styles from "./Expenses.module.css";

//functional component that receives props
const Expenses = (props) => {
	//returns this whole component
	return (
		/*Card component wraps the whole Expenses section*/
		<Card className={styles["expenses"]}>
			{/*loops through expenses and creates an ExpenseItem for each element */}
			{props.expenses.map((el) => {
				return (
					//uses ExpenseItem component to create for each element (key is for better react performance)
					<ExpenseItem key={el.id} expense={el} />
				);
			})}
		</Card>
	);
};

//exports the component so it can be used in other files
export default Expenses;
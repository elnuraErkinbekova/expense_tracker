//importing Button component
import Button from "../ui/Button";

//importing ExpenseDate component
import ExpenseDate from "./ExpenseDate";

//importing CSS but as module: so that there are no conflicts with class names
import styles from "./ExpenseItem.module.css";

//functional component that receives props
const ExpenseItem = (props) => {
	//returns this whole component
	return (
		/*main container as a div*/
		<div className={styles["expense-item"]}>
			{/* displays expense title as h2 */}
			<h2 className={styles["expense-item__description"]}>
				{props.expense.title}
			</h2>

			{/*displays expense price with currency: KGS */}
			<div className={styles["expense-item__price"]}>
				{props.expense.price} KGS
			</div>

			{/*takes ExpenseDate and uses it for date*/}
			<ExpenseDate date={props.expense.date} />
		</div>
	);
};

//exports component so it can be imported and used in other files
export default ExpenseItem;
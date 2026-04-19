//importing React library for JSX and components
import React from "react";

//importing CSS but as module: so that there are no conflicts with class names
import styles from "./Card.module.css";

//functional component that receives props using destructuring: ({ children, className })
const Card = ({ children, className }) => {

	//returns a div that wraps any content passed into Card
	return (
		//div with css module usage
		<div className={`${className} ${styles.card}`}>
			{/* renders whatever is placed between <Card>...</Card> like whole div whith child elements */}
			{children}
		</div>
	);
};

//exports component so it can be reused in other files
export default Card;
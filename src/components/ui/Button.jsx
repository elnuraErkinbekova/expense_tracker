//importing React library for JSX and component
import React from "react";

//functional component that receives props using destructuring here: ({ children, onClick })
const Button = ({ children, onClick }) => {
	//returns a button element to be rendered in the UI
	return (
		//button element that functions on onclikc
		<button onClick={onClick}>
			{/* displays whatever is passed between <Button>...</Button>  for example Add */}
			{children}
		</button>
	);
};

//exports component so it can be reused in other files
export default Button;

//importing React library for jsx and components
import React from "react";

//importing ReactDOM to connect React app to the real DOM in the browser
import ReactDOM from "react-dom/client";

//importing CSS but as module: so that there are no conflicts with class names
import "./index.css";

//importing main App component
import App from "./App";

//selecting the root DOM element from index.html and creating React root
const root = ReactDOM.createRoot(document.getElementById("root"));

//rendering React application inside the root element
root.render(
	/* StrictMode helps detect potential problems in development */
	<React.StrictMode>
		{/* the whole app is rendered here */}
		<App />
	</React.StrictMode>,
);

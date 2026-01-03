import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Hub } from "nerdy-lib";
import Workout from "./Workout.jsx";

const getFooter = () => {
	return (
		<div className="tool-footer">
			<a href="https://github.com/nerdytoolbox/workout/issues/new?template=ISSUE_TEMPLATE.md">Report issues / Feature requests</a>
			{/*<span>&nbsp;|&nbsp;</span>*/}
			{/*<a href="https://github.com/nerdytoolbox/workout/releases/tag/v1.0.0">v1.0.0</a>*/}
		</div>
	)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
	  <Hub footer={getFooter()}>
			<Workout />
	  </Hub>
  </StrictMode>,
)

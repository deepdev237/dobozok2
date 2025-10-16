import { useState } from 'react'
import './App.css'
import Doboz1 from './doboz1.jsx'
import Doboz2 from './doboz2.jsx'

function App() {
	const [count, setCount] = useState(0)

	return (
		<div>
			Dobozok 2

			<Doboz1 kiindulo={15} hatterszin="blue">

			</Doboz1>

			<Doboz2 kiindulo={2} hatterszin="red">

			</Doboz2>			
		</div>
	)
}

export default App

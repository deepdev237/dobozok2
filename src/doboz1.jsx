import { useState } from 'react'

const Doboz1 = (props) => {
    const [szamlalo, setSzamlalo] = useState(props.kiindulo)

    return (
        <div
        style={{
            width : "150px",
            height : "150px",
            backgroundColor : props.hatterszin
        }}
        className="p-2 m-5 rounded"
        
        >
            <h1>{szamlalo}</h1>
            <button
            style={{margin: "0.5em"}}
            onClick={() => {
                setSzamlalo(szamlalo + 1)
            }}>
                +
            </button>

            <button
            style={{margin: "0.5em"}}
            onClick={() => {
                setSzamlalo(szamlalo - 1)
            }}>
                -
            </button>
        </div>
    )
}

export default Doboz1;
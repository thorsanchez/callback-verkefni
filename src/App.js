import React, { useState } from "react";
import "./styles.css"
import Callback from "./Callback.js"

// foreldri
export default function App() {
    const [UIColor, setUIColor] = useState(null);

    //callback function
    const getColor = (color) => {
        setUIColor(color);
    }
    return (
        <div 
            className="App"
            style={{ backgroundColor: UIColor || 'white' }}>
            <Callback getColor={getColor} />
        </div>
    );
}

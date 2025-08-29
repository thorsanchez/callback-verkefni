import React, { useState } from "react";

//barn
const Callback = ({getColor}) => {
    const [ActiveColor, setActiveColor] = useState(null);

    const handleChange = (e) => {
        const { value } = e.target;
        setActiveColor(value);
        getColor(value);
    }

    return (
        <input
            type="text"
            id="input"
            aria-label="input"
            onChange={handleChange}
            value = {ActiveColor}/>
    )
}

export default Callback;
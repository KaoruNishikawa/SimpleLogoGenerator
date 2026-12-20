import React, { type ReactNode } from "react";

import "./RangeInput.scss";


function RangeInput(
    props: Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">
): ReactNode {
    return (
        <input type="range" className="range-input" {...props} />
    )
}


export default RangeInput;

import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

export function CharSel() {
    const navigate = useNavigate();

    function handleNext() {
        navigate("/home");
    }
    return (
        <div>
            <h1>Character Selection</h1>
            <button onClick={handleNext}>Go to Home</button>
        </div>
    );
}

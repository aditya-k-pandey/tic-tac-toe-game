import circle_icon from "../assets/circle.png"
import cross_icon from "../assets/cross.png"

const Boxes = ({ value, squareClick }) => {
    return <div className="boxes" onClick={squareClick}>
        {value === "X" && (<img src={cross_icon} className="h-10 w-10" />)}

        {value === "O" && (<img src={circle_icon} className="h-10 w-10" />)}

    </div>
}

export default Boxes;
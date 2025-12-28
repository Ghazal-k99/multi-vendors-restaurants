import { Button } from "react-bootstrap";
import "./style.css"

export function AppButton ({
    label,
    color = "var(--color-white)",
    BgColor = "var(--color-red)",       
    fontSize = "var(--font-size-20)",
    fontWeight = "var(--font-weight-700)",
    onClick,
    
}){
    return(
    <Button className="app-button" variant="danger" 
        style={{ backgroundColor: BgColor, fontSize: fontSize, color, fontWeight }}
        onClick={onClick}
    >
        {label}
    </Button>
    
)}

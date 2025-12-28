import { Stack } from "react-bootstrap"
import whyTermbi from "../../../../assets/svg/why-termbi.svg"
import "./style.css"

export function WhyTermbiSec(){
    return(
        <>
        <div className="container" id="about-us">
            <Stack className="why-termbi-sec d-flex justify-content-center align-items-center text-center gap-3 py-5">
                <img src={whyTermbi} alt="why termbi" width="210px" />
                <p >Termbi's booking tool allows guests to check table availability in real time and then book a table with just a few clicks. Even outside of your business hours. Your effort: Low. Your benefit: Up to 30% more bookings.<br/>With Termbi, you are instantly listed on over 100 national and international platforms. </p>
            </Stack>
        </div>
        </>
    )
}
import { PricingPackagesList } from "../pricing-packages-list"
import "./style.css"
import { Stack } from "react-bootstrap"

export function PricingPackagesSec() {
    return (
        <div className="sec-container container">
            <Stack className="d-flex justify-content-center align-items-center gap-3 gap-md-5">
                <h3 className="pricing-packages-title text-center"> <span>Pricing</span> Packages</h3>
                <PricingPackagesList />
            </Stack>
        </div>
    )
}
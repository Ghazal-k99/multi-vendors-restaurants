import { AppButton } from "../../../../shared/components/app-button";
import "./style.css"

export function TermbiHeroSec() {
    return (
        <div className="hero">
            <div className="hero-content text-left d-flex align-items-center">
                <div className="hero-text text-white max-w-md d-flex flex-column ">
                    <h1 >Get your own restaurant website</h1>
                    <p className="py-6">Termbi´s booking solution for restaurants makes a lot of your daily business tasks much easier, so that you can fully focus on your guests.</p>
                    <AppButton label="Try Now" />
                </div>
            </div>
        </div>
    )
}
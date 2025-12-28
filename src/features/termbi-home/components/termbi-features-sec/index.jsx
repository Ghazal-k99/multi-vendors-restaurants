import "./style.css"
import termbi from "../../../../assets/svg/termbi-black-logo.svg"
import dashboard from "../../../../assets/images/dash-board.png"
import { Stack, Row, Col } from "react-bootstrap"
export function TearmbiFeaturesSec() {
    return (
        <div className="sec-container container">
            <Stack className="d-flex justify-content-center align-items-center  gap-md-5">
                <h3 className="termbi-features-title"><span className="me-2 "><img src={termbi} alt="logo" className="termbi-logo" width="130px" /></span>Features</h3>
                <Row className="dashboard-row">
                    <Col md={6} className=" d-flex justify-content-center align-items-center ">
                        <Stack className="dashboard-col-text align-items-center align-items-md-start gap-4 w-100">
                            <h3 className="dashboard-title text-center text-md-start">Dashboard</h3>
                            <p className="dashboard-text">Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit, Sed Do Eiusmod Tempor Incididunt Ut Labore Et Dolore Magna Aliqua. Ut Enim Ad Minim Veniam, Quis Nostrud Exercitation Ullamco Laboris Nisi Ut Aliquip Ex Ea Commodo Consequat.</p>
                        </Stack>    
                    </Col>
                    <Col md={6} className="text-center">
                        <img src={dashboard} alt="dashboard" className="img-fluid" />
                    </Col>
                </Row>
            </Stack>
        </div>
    )
}
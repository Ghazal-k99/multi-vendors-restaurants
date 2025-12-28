import { TermbiFooter } from "../termbi-footer";
import { TermbiNavbar } from "../termbi-navbar";

export function DefaultLayout({ children }) {
    return (
    <>   
        <TermbiNavbar />
            <main>
                {children}
            </main>
        <TermbiFooter />  
    </>
    )
}
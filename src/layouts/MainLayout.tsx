import DashboardHeader from "../features/DashboardHeader";
import { Outlet } from "react-router-dom";

function MainLayout() {
    return(
        <>
        <DashboardHeader />
        <Outlet />
        </>
    );
}
export default MainLayout;
    

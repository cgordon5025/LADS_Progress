import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { Box } from "@mui/material";
import LoginPage from "./LoginPage";
import DashBoardPage from "./DashBoardPage"
import { useInterval } from "../tools";
import usePersonAuthStore from "./store/personAuthStore";
import { useEffect } from "react";
const RenderRoutes = () => {
    const accessToken = usePersonAuthStore((state) => state.access_token);
    const setValuesFromToken = usePersonAuthStore((state) => state.setValuesFromToken);
    useEffect(() => {
        if (!accessToken) return;
        setValuesFromToken(accessToken);
    }, [accessToken]);

    return (
        <Box component="div" sx={{ width: "100%", height: "100%" }}>
            <Router>
                <Routes>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/dashboard" element={<DashBoardPage />} />
                    {/* <Route path="/plushies" element={<PlushiesPage />} /> */}
                    {/* <Route path="/kittyCard" element={<KittyCardPage />} /> */}
                    {/*<Route path="character/:id" element={<CharacterPage />} /> */}
                    <Route path="*" element={<LoginPage />} />
                </Routes>
                <AuthenticationMonitor />

            </Router>
        </Box>
    )
}

function AuthenticationMonitor() {
    const accessToken = usePersonAuthStore((state) => state.access_token);
    const navigate = useNavigate();
    const location = useLocation();
    const destroy = usePersonAuthStore((state) => state.destroy);
    useInterval(() => {
        if (!accessToken) return;
        const payload = JSON.parse(atob(accessToken.split(".")[1]));
        if (location.pathname !== "/" && Date.now() >= payload.exp * 1000) {
            console.log("Access token expired")
            destroy();
            navigate("/");
        }
    }, 1000);
    return null;
}

export default RenderRoutes;
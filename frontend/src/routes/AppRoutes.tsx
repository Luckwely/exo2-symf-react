import { BrowserRouter, Routes, Route } from "react-router";
import HomePage from "../pages/HomePage";
import ArticlePage from "../pages/ArticlePage";
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import Nav from "../components/nav";
import ForgotPasswordPage from "../pages/auth/ForgotPasswordPage";
import Footer from "../components/footer";
import CategoryPage from "../pages/category/CategoryPage";

export default function AppRoutes() {
    return (
        <>
            <BrowserRouter>
                <Nav />
                <Routes>
                    <Route index element={<HomePage />} />
                    <Route path="/articles" element={<ArticlePage />} />
                    <Route path="/categories" element={<CategoryPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                </Routes>
                <Footer />
            </BrowserRouter>
        </>
    )
}

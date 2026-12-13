import { lazy, Suspense } from "react";
import { Routes, Route, Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import Loader from "./components/Loader";

// lazy loading: a page is downloaded only when the user opens it
const Home = lazy(() => import("./pages/Home"));
const AnimalDetails = lazy(() => import("./pages/AnimalDetails"));
const AdoptionForm = lazy(() => import("./pages/AdoptionForm"));
const Rescue = lazy(() => import("./pages/Rescue"));
const Favorites = lazy(() => import("./pages/Favorites"));
const MyRequests = lazy(() => import("./pages/MyRequests"));
const About = lazy(() => import("./pages/About"));
const Login = lazy(() => import("./pages/Login"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
    return (
        <div className="app">

            <Navbar />

            <Suspense fallback={<Loader text="Loading page..." />}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/favorites" element={<Favorites />} />
                    <Route path="/rescue" element={<Rescue />} />

                    {/* dynamic route - id comes from the URL */}
                    <Route path="/animals/:id" element={<AnimalDetails />} />

                    {/* protected nested routes - login is needed */}
                    <Route
                        path="/adopt"
                        element={
                            <ProtectedRoute>
                                <Outlet />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<AdoptionForm />} />
                        <Route path=":id" element={<AdoptionForm />} />
                    </Route>

                    <Route
                        path="/my-requests"
                        element={
                            <ProtectedRoute>
                                <MyRequests />
                            </ProtectedRoute>
                        }
                    />

                    {/* 404 page */}
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </Suspense>

            <Footer />

        </div>
    );
}

export default App;

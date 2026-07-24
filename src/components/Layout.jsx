import Header from "./Header.jsx";
import {Outlet} from "react-router-dom";

function Layout() {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Header />

            <main className="flex-1 w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Outlet/>
            </main>

            <footer className="border-t border-gray-200 bg-white">
                <div className="mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center text-sm text-gray-500">
                    © {new Date().getFullYear()} Task Manager
                </div>
            </footer>
        </div>
    );
}

export default Layout;
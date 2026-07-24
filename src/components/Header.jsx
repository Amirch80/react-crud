import {useState} from "react";
import {Link} from "react-router-dom";

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        {label: "Home", href: "/"},
        {label: "Tasks", href: "/tasks"},
    ];

    return (
        <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
            <div className="mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-indigo-600">
                          Task Manager
                        </span>
                    </div>

                    <nav className="hidden md:flex items-center gap-6">
                        {navLinks.map((link) => (
                            <Link to={link.href}
                               className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    <button
                        className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:bg-gray-100"
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                        aria-label="Toggle menu">
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24">
                            {isMenuOpen ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            )}
                        </svg>
                    </button>
                </div>

                {isMenuOpen && (
                    <nav className="md:hidden pb-4 flex flex-col gap-2">
                        {navLinks.map(link => (
                            <Link to={link.href}
                               className="text-sm font-medium text-gray-600 hover:text-indigo-600 px-2 py-2 rounded-md hover:bg-gray-50">
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                )}
            </div>
        </header>
    );
}

export default Header;
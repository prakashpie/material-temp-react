import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';

const MainLayout: React.FC = () => {
    const location = useLocation();

    const navItems = [
        { label: 'Home', path: '/' },
        { label: 'Button', path: '/components/button' },
    ];

    return (
        <div className="flex min-h-screen bg-[var(--sys-color-background)] text-[var(--sys-color-on-background)]">
            {/* Sidebar */}
            <aside className="w-64 border-r border-[var(--sys-color-outline-variant)] flex flex-col">
                <div className="p-6">
                    <h1 className="text-[var(--sys-typescale-title-large)] font-bold text-[var(--sys-color-primary)]">
                        Material Expressive
                    </h1>
                </div>
                <nav className="flex-1 px-4 py-2 flex flex-col gap-1">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`
                  px-4 py-3 rounded-[var(--sys-shape-corner-full)] text-[var(--sys-typescale-label-large)]
                  transition-colors duration-200
                  ${isActive
                                        ? 'bg-[var(--sys-color-secondary-container)] text-[var(--sys-color-on-secondary-container)] font-semibold'
                                        : 'text-[var(--sys-color-on-surface-variant)] hover:bg-[var(--sys-color-surface-variant)]/50'}
                `}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-y-auto h-screen">
                <Outlet />
            </main>
        </div>
    );
};

export default MainLayout;

import React from 'react';

const Home: React.FC = () => {
    return (
        <div className="space-y-6">
            <h1 className="text-[var(--sys-typescale-display-medium)] text-[var(--sys-color-on-surface)]">
                Welcome
            </h1>
            <p className="text-[var(--sys-typescale-body-large)] text-[var(--sys-color-on-surface-variant)] max-w-2xl">
                This is the component showcase for the **Material Expressive React Library**.
                Select a component from the sidebar to explore its variants, states, and theming capabilities.
            </p>
        </div>
    );
};

export default Home;

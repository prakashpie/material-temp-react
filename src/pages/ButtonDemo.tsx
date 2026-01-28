import React, { useState } from 'react';
import Button from '../components/button/Button';

// Helper for section headers
const SectionTitle = ({ children }: { children: React.ReactNode }) => (
    <h2 className="text-[var(--sys-typescale-title-medium)] text-[var(--sys-color-on-surface)] mt-8 mb-4">
        {children}
    </h2>
);

const ButtonDemo: React.FC = () => {
    const [count, setCount] = useState(0);

    return (
        <div className="pb-20">
            <h1 className="text-[var(--sys-typescale-display-small)] text-[var(--sys-color-on-surface)] mb-2">
                Button
            </h1>
            <p className="text-[var(--sys-typescale-body-large)] text-[var(--sys-color-on-surface-variant)] mb-8">
                Buttons help people take action, such as sending an email, sharing a document, or liking a comment.
            </p>

            {/* Variants */}
            <div className="p-6 rounded-[var(--sys-shape-corner-large)] border border-[var(--sys-color-outline-variant)] bg-[var(--sys-color-surface)]">
                <SectionTitle>Variants</SectionTitle>
                <div className="flex flex-wrap gap-4 items-center">
                    <Button variant="filled" onClick={() => setCount(c => c + 1)}>Filled</Button>
                    <Button variant="outlined">Outlined</Button>
                    <Button variant="text">Text</Button>
                    <Button variant="elevated">Elevated</Button>
                    <Button variant="tonal">Tonal</Button>
                </div>

                <SectionTitle>Sizes</SectionTitle>
                <div className="flex flex-wrap gap-4 items-center">
                    <Button size="xs">XS</Button>
                    <Button size="sm">Small</Button>
                    <Button size="md">Medium</Button>
                    <Button size="lg">Large</Button>
                    <Button size="xl">Extra Large</Button>
                </div>

                <SectionTitle>States</SectionTitle>
                <div className="flex flex-wrap gap-4 items-center">
                    <Button disabled>Disabled</Button>
                    <Button softDisabled>Soft Disabled</Button>
                    <Button loading>Loading</Button>
                    <Button loading loadingText="Saving...">Loading Text</Button>
                </div>

                <SectionTitle>Shapes</SectionTitle>
                <div className="flex flex-wrap gap-4 items-center">
                    <Button shape="round">Round (Default)</Button>
                    <Button shape="square">Square</Button>
                </div>
            </div>

            {/* --- Local Overrides Demo --- */}
            <h2 className="text-[var(--sys-typescale-headline-small)] text-[var(--sys-color-primary)] mt-12 mb-4">
                Customization (Local Overrides)
            </h2>
            <div className="p-6 rounded-[var(--sys-shape-corner-large)] border border-[var(--sys-color-outline-variant)] bg-[var(--sys-color-surface-variant)]/30">
                <p className="text-[var(--sys-typescale-body-medium)] text-[var(--sys-color-on-surface-variant)] mb-6">
                    You can override component styles locally by passing CSS variables via the `style` prop.
                    This is useful for one-off deviations from the design system.
                </p>

                <div className="flex flex-col gap-6">
                    {/* Example 1: Custom Color */}
                    <div className="flex flex-col gap-2">
                        <h3 className="text-[var(--sys-typescale-label-large)] opacity-70">Custom Color</h3>
                        <div className="flex items-center gap-4">
                            <Button
                                style={{
                                    '--comp-button-filled-container-color': '#10B981', // Emerald 500
                                    '--comp-button-filled-label-color': '#FFFFFF'
                                } as React.CSSProperties}
                            >
                                Success Button
                            </Button>
                            <code className="text-xs bg-black/10 p-2 rounded">
                                style={`{{ '--comp-button-filled-container-color': '#10B981' }}`}
                            </code>
                        </div>
                    </div>

                    {/* Example 2: Custom Shape */}
                    <div className="flex flex-col gap-2">
                        <h3 className="text-[var(--sys-typescale-label-large)] opacity-70">Custom Shape</h3>
                        <div className="flex items-center gap-4">
                            <Button
                                style={{
                                    '--comp-button-shape': '4px',
                                    '--comp-button-filled-container-color': '#EF4444' // Red 500
                                } as React.CSSProperties}
                            >
                                Delete (Boxy)
                            </Button>
                            <code className="text-xs bg-black/10 p-2 rounded">
                                style={`{{ '--comp-button-shape': '4px' }}`}
                            </code>
                        </div>
                    </div>
                    {/* Example 3: UI Prop Override (Nuxt UI Style) */}
                    <div className="flex flex-col gap-2">
                        <h3 className="text-[var(--sys-typescale-label-large)] opacity-70">UI Prop (Deep Config)</h3>
                        <div className="flex items-center gap-4">
                            <Button
                                ui={{
                                    background: 'rounded-none border-2 border-dashed border-red-500',
                                    content: 'text-red-500 font-bold uppercase tracking-widest'
                                }}
                            >
                                Deep Override
                            </Button>
                            <code className="text-xs bg-black/10 p-2 rounded">
                                ui={`{{ background: 'rounded-none...', content: 'uppercase...' }}`}
                            </code>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-8 text-sm opacity-50">
                Interaction Count: {count}
            </div>
        </div>
    );
};

export default ButtonDemo;

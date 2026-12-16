// src/components/atoms/InteractiveDemo.tsx
import { useState } from 'react';

export function InteractiveDemo() {
    const [count, setCount] = useState(0);

    return (
        <div className="my-6 rounded-md border border-border-200 bg-primary-50 px-6 py-6 text-center">
            <h4>React Component Inside Markdown!</h4>
            <button
                type="button"
                onClick={() => setCount(c => c + 1)}
                className="control control-primary mt-4"
            >
                Clicked {count} times
            </button>
        </div>
    );
}
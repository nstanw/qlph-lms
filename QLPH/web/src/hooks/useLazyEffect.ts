import { useEffect, useRef } from 'react';

export const useLazyEffect = (effect: () => void | Promise<void>, dependencies: any[]) => {
    const isFirstRender = useRef(true);

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        effect();
    }, dependencies);
};

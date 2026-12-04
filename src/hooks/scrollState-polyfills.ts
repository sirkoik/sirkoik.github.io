import { useEffect, useRef, type RefObject } from "react";

// useStickyState: Check if a sticky header is stuck to the top
// polyfill used to toggle sticky header styles when the scroll position moves to a sentinel element's position
export function useStickyStatePolyfill<T extends HTMLElement = HTMLElement>() {
    const sentinelRef = useRef<HTMLDivElement>(null);
    const headerRef = useRef<T>(null);

    useEffect(() => {
        const sentinel = sentinelRef.current;
        const header = headerRef.current;

        if (!sentinel || !header) return;

        // use CSS container-query based scroll state to bypass this polyfill if supported
        if (CSS.supports("container-type", "scroll-state")) return;

        const observer = new IntersectionObserver(([entry]) => {
            const top = entry.rootBounds?.top ?? 0;
            const stuck = entry.boundingClientRect.bottom <= top;

            header.classList.toggle("header-stuck", stuck);
        });

        observer.observe(sentinel);

        return () => observer.disconnect();
    }, []);

    return {sentinelRef, headerRef};
};

// useScrolledState: Check if a container has scrolled.
// polyfill used to hide/show "To Top" button based on container scroll position
export function useScrolledStatePolyfill(ref: RefObject<HTMLElement | null>) {
    // const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const container = ref.current;
        if (!container) return;

        if (CSS.supports("container-type", "scroll-state")) return;

        const update = () => {
            // setIsScrolled(container.scrollTop > 0);
            container.classList.toggle("is-scrolled", container.scrollTop > 0);
        };

        update();

        container.addEventListener("scroll", update, {passive: true});
        return () => {
            container.removeEventListener("scroll", update);
            container.classList.remove("is-scrolled");
        }
    }, [ref]);
}
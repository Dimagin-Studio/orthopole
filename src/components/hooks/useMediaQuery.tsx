import { useEffect, useState } from "react"

export function useMediaQuery(query: string) {
    const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

    useEffect(() => {
        const mediaQuery = window.matchMedia(query);
        const onChange = () => setMatches(mediaQuery.matches);

        onChange();
        mediaQuery.addEventListener("change", onChange);
        // Filet de sécurité : certains environnements n'émettent pas "change"
        window.addEventListener("resize", onChange);

        return () => {
            mediaQuery.removeEventListener("change", onChange);
            window.removeEventListener("resize", onChange);
        };
    }, [query]);

    return matches;
}

import {useEffect, useLayoutEffect, useRef, useState} from "react";

const ScrollingText = ({
                           items = [],
                           speed = 55,
                           direction = "left",
                           separator = "+",
                           pauseOnHover = false,
                           fade = true,
                           rules = true,
                           sheen = false,
                           className = "",
                           itemClassName = "",
                       }) => {
    const viewportRef = useRef(null);
    const groupRef = useRef(null);
    const [copies, setCopies] = useState(2);
    const [duration, setDuration] = useState(0);

    useLayoutEffect(() => {
        const viewport = viewportRef.current;
        const group = groupRef.current;
        if (!viewport || !group) return;

        const measure = () => {
            const groupWidth = group.scrollWidth;
            if (!groupWidth) return;
            setCopies(Math.max(2, Math.ceil(viewport.offsetWidth / groupWidth) + 1));
            setDuration(groupWidth / speed);
        };

        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(viewport);
        observer.observe(group);
        return () => observer.disconnect();
    }, [items, speed, separator]);

    useEffect(() => {
        if (!document.fonts?.ready) return;
        document.fonts.ready.then(() => {
            const group = groupRef.current;
            if (group?.scrollWidth) setDuration(group.scrollWidth / speed);
        });
    }, [speed]);

    const label = items.filter((i) => typeof i === "string").join(` ${separator} `);

    const Group = ({innerRef}) => (
        <div ref={innerRef} className="flex shrink-0 items-center">
            {items.map((item, i) => (
                <span key={i} className="flex shrink-0 items-center">
          <span
              className={`whitespace-nowrap px-5 text-sm font-bold uppercase tracking-[0.22em] sm:px-7 sm:text-base ${
                  sheen ? "edc-sheen" : "edc-engraved text-bar-bambi-gold"
              } ${itemClassName}`}
          >
            {item}
          </span>
          <span aria-hidden className="select-none text-[0.6rem] text-bar-bambi-gold/45">
            {separator}
          </span>
        </span>
            ))}
        </div>
    );

    return (
        <div
            data-edc
            aria-label={label}
            className={`edc-marquee group relative isolate w-full overflow-hidden py-4 ${className}`}
        >
            {rules && (
                <>
          <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bar-bambi-gold/35 to-transparent"
          />
                    <span
                        aria-hidden
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-bar-bambi-gold/35 to-transparent"
                    />
                </>
            )}

            <div
                ref={viewportRef}
                className={fade ? "edc-marquee__mask" : undefined}
                aria-hidden
            >
                <div
                    className={`edc-marquee__track flex w-max ${
                        pauseOnHover ? "group-hover:[animation-play-state:paused]" : ""
                    }`}
                    style={{
                        animationDuration: duration ? `${duration * copies}s` : undefined,
                        animationDirection: direction === "right" ? "reverse" : "normal",
                        "--edc-shift": `${100 / (copies + 1)}%`,
                    }}
                >
                    {/* eslint-disable-next-line react-hooks/static-components */}
                    <Group innerRef={groupRef}/>
                    {Array.from({length: copies}, (_, i) => (
                        <Group key={i}/>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ScrollingText;
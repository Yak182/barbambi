const Bracket = ({position}) => {
    const corner = {
        tl: "top-0 left-0 border-t border-l",
        tr: "top-0 right-0 border-t border-r",
        bl: "bottom-0 left-0 border-b border-l",
        br: "bottom-0 right-0 border-b border-r",
    }[position];

    return (
        <span
            aria-hidden
            className={`pointer-events-none absolute ${corner} h-4 w-4 border-bar-bambi-gold/45 sm:h-5 sm:w-5`}
        />
    );
};

const Medallion = ({image, alt}) => (
    <span className="relative mb-0.5 block h-12 w-12 sm:h-14 sm:w-14">
        <span
            aria-hidden
            className="absolute -inset-1 rounded-full border border-bar-bambi-gold/25 transition-all duration-500 group-hover:-inset-[6px] group-hover:border-bar-bambi-gold/50"
        />
    <span className="relative block h-full w-full overflow-hidden rounded-full ring-1 ring-bar-bambi-gold/50">
      {typeof image === "string" ? (
          <img
              src={image}
              alt={alt}
              loading="lazy"
              className="h-full w-full "
          />
      ) : (
          <span className="flex h-full w-full items-center justify-center">{image}</span>
      )}
        <span
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-bar-bambi-gold/15 mix-blend-multiply"
        />
      <span aria-hidden className="edc-rake absolute inset-0"/>
    </span>
  </span>
);

const Fact = ({label, value, image, alt, index, first}) => {
    const isProse = typeof value === "string" && value.length > 40;

    return (
        <div
            className={`group relative flex min-w-0 flex-col items-center justify-center gap-2 px-3 py-6 transition-transform duration-500 ease-out hover:-translate-y-0.5 sm:px-5 ${
                isProse ? "max-w-[34ch] flex-1" : "max-w-[20ch] shrink-0"
            }`}
            style={{"--edc-delay": `${index * 110}ms`}}
        >
            {!first && (
                <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-5 left-0 w-px bg-gradient-to-b from-transparent via-bar-bambi-gold/35 to-transparent"
                />
            )}

            {image && <Medallion image={image} alt={alt ?? label}/>}

            <p className="edc-sheen edc-settle text-center text-[0.625rem] font-bold uppercase leading-none tracking-[0.24em] sm:text-xs">
                {label}
            </p>

            {value && (
                <p
                    className={`edc-engraved break-words text-center text-bar-bambi-gold/90 transition-colors duration-500 group-hover:text-bar-bambi-gold ${
                        isProse
                            ? "text-sm leading-relaxed text-pretty"
                            : "text-sm tabular-nums sm:text-base"
                    }`}
                >
                    {value}
                </p>
            )}
        </div>
    );
};

const EventDetailCard = ({
                             facts = [],
                             children,
                             className = "",
                             bgClassName = "",
                             gold,
                             goldHighlight,
                             brackets = true,
                         }) => {

    return (
        <div
            data-edc
            style={{
                ...(gold ? {"--edc-gold": gold} : null),
                ...(goldHighlight ? {"--edc-gold-hi": goldHighlight} : null),
            }}
            className={`relative isolate z-[70] flex max-h-full w-full overflow-hidden ${bgClassName} ${className}`}
        >
            <span
                aria-hidden
                className="pointer-events-none absolute -left-24 top-1/2 -z-10 h-64 w-64 -translate-y-1/2 rounded-full bg-bar-bambi-gold/[0.07] blur-3xl"
            />
            <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bar-bambi-gold/40 to-transparent"
            />
            <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-bar-bambi-gold/20 to-transparent"
            />

            {brackets && (
                <>
                    <Bracket position="tl"/>
                    <Bracket position="tr"/>
                    <Bracket position="bl"/>
                    <Bracket position="br"/>
                </>
            )}

            <div
                className={`flex min-w-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
                    children ? "shrink" : "flex-1 justify-center"
                }`}
            >
                {facts.map(({label, value, image, alt}, i) => (
                    <Fact
                        key={label ?? i}
                        label={label}
                        value={value}
                        image={image}
                        alt={alt}
                        index={i}
                        first={i === 0}
                    />
                ))}
            </div>

            {children && (
                <div className="relative flex min-w-0 flex-1 items-center px-4 py-6 sm:px-8">
                    <div
                        className="flex flex-col gap-3 text-sm  sm:text-base">
                        {children}
                    </div>
                </div>
            )}
        </div>
    );
};

export default EventDetailCard;
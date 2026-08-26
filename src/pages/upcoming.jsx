import HeaderNews from "@/components/Header-News.jsx";
import GooeyEffect from "@/components/GooeyEffect/index.jsx";
import Buttons from "@/components/Buttons.jsx";
import EventDetailCard from "@/components/UpcomingCard.jsx";
import VibeCard from "@/components/VibeCard.jsx";
import ScrollingText from "@/components/ScrollingText.jsx";

const Upcoming = () => {
    return (
        <div className="w-full min-h-screen overflow-x-hidden">
            <div className="flex flex-col items-center">
                <HeaderNews title={"Upcoming Events"} className={"!py-2 !mb-6 sm:!mb-10"}/>
            </div>

            <section className="flex flex-col lg:flex-row w-full lg:h-[500px]">
                <GooeyEffect
                    src={"/gradient-bg.png"}
                    hoverSrc={"/media-photos/bambi-dancing.png"}
                    className="w-full lg:w-1/2 min-h-[260px] sm:min-h-[320px] lg:min-h-0 lg:h-full"
                    childrenClassName="flex items-center justify-center w-full h-full px-4 sm:px-6 py-8"
                >
                    <Buttons
                        label={"Bambi Burlesque"}
                        to={"https://tickets.myguestlist.com/v26a337a2c5e665/bambi-burlesque-/evs6a337a2c65d41/"}
                        className={"!w-full !max-w-[500px] !text-base sm:!text-lg"}
                    />
                </GooeyEffect>

                <div className="flex flex-col md:flex-row lg:flex-col xl:flex-row w-full lg:w-1/2 lg:h-full">
                    <div
                        className="flex items-center justify-center w-full md:w-1/2 lg:w-full xl:w-1/2 px-4 sm:px-8 py-8 md:py-6">
                        <EventDetailCard
                            className={"w-full h-full scrollbar-none"}
                            facts={[
                                {
                                    label: "Attire",
                                    value: `Heading out for the night calls for effortless style that balances comfort and elegance.`
                                },
                                {
                                    image: "/media-photos/021105e9-26c6-4a31-8a5b-d34172136fa0.jpeg",
                                },
                            ]}
                        />
                    </div>


                    <div
                        className="flex flex-col justify-center gap-6 w-full md:w-1/2 lg:w-full xl:w-1/2 px-4 sm:px-8 py-8 md:py-6 bg-white md:overflow-y-auto border-b-[16px] border-solid border-transparent [border-image:url('/gradient-bg.png')_30_round] sm:border-b-[0px] ">
                        <EventDetailCard
                            className={"w-full"}
                            facts={[
                                {label: "Attire", value: "Vintage Glam"},
                                {label: "Cost", value: "$89pp"},
                            ]}
                        />
                        <EventDetailCard
                            className={"w-full"}
                            facts={[
                                {label: "Attire", value: "Vintage Glam"},
                                {label: "Cost", value: "$89pp"},
                                {label: "Testing", value: "$89pp"},
                                {label: "Testing", value: "$89pp"},
                            ]}
                        />
                    </div>
                </div>
            </section>


            <ScrollingText
                items={["Bar Bambi", "Bambi Burlesque", "Dinner With a Vibe", "Your Table is Your Ticket"]}
                className={"!text-2xl sm:!text-3xl"}
                speed={190}
            />

            <section className="flex flex-col lg:flex-row w-full lg:h-[500px]">
                <div
                    className="flex items-center justify-center w-full lg:w-1/2 bg-slate-900/90 px-4 sm:px-8 py-10 lg:py-6 lg:overflow-y-auto">

                    <EventDetailCard
                        className={"w-full max-w-6xl h-full mx-auto"}
                        bgClassName={"bg-slate-900/90"}
                        gold={"#e8b4b8"}
                        goldHighlight={"#fff5f5"}
                        brackets={true}
                        facts={[
                            {label: "Attire", value: "Vintage Glam"},
                            {label: "Cost", value: "$120pp"},
                            {
                                image: "/media-photos/0R7A8403.jpg",
                                alt: "Guests dancing at Bar Bambi",
                            },
                            {label: "Doors", value: "8:00pm"},
                        ]}
                    >
                        <div className={"lowercase items-center justify-center flex flex-col gap-y-10"}>
                            <p>Bar BAMBI IS A LATE NIGHT BAR SERVING ITALIAN COCKTAILS, WINE, SHARE PLATES & MUSIC
                                THURSDAY
                                – SUNDAY NIGHT. FOR FIRST DATES, DINNER DATES, BIRTHDAY DATES AND OFFICE PARTY
                                DATES.</p>
                            <p>BAR BAMBI TAKES BOOTH & TABLE BOOKINGS FOR TWO RIGHT UP TO GROUPS OF 250. WALK-INS ARE
                                ALWAYS
                                WELCOME SUBJECT TO CAPACITY. </p>
                        </div>
                    </EventDetailCard>


                </div>

                <GooeyEffect
                    src={"/gradient-bg.png"}
                    hoverSrc={"/media-photos/diningwithPEOPLE.jpeg"}
                    className="w-full lg:w-1/2 min-h-[260px] sm:min-h-[320px] lg:min-h-0 lg:h-full"
                    childrenClassName="flex items-center justify-center w-full h-full px-4 sm:px-6 py-8"
                >
                    <Buttons
                        label={"Event 1"}
                        to={""}
                        className={"!w-full !max-w-[500px] !text-base sm:!text-lg"}
                    />
                </GooeyEffect>
            </section>

            <ScrollingText
                items={["Bar Bambi", "Bambi Burlesque", "Dinner With a Vibe", "Your Table is Your Ticket"]}
                className={"!text-2xl sm:!text-3xl"}
                speed={190}
            />

            <section className="flex flex-col lg:flex-row w-full lg:h-[500px]">
                <GooeyEffect
                    src={"/gradient-bg.png"}
                    hoverSrc={"/media-photos/bambi-dancing.png"}
                    className="w-full lg:w-1/2 min-h-[260px] sm:min-h-[320px] lg:min-h-0 lg:h-full"
                    childrenClassName="flex items-center justify-center w-full h-full px-4 sm:px-6 py-8"
                >
                    <VibeCard
                        title={"Dinner With a Vibe"}
                        image={"/media-photos/0R7A8403.jpg"}
                        description="book your dinner and get a complimentary access to the club"
                        className={"w-full"}
                    />
                </GooeyEffect>


                <div
                    className="flex items-center justify-center w-full lg:w-1/2 bg-white px-4 sm:px-8 py-10 lg:py-6 lg:overflow-y-auto">
                    <div className="flex flex-col lg:flex-row w-full lg:w-1/2 lg:h-full ">
                        <EventDetailCard
                            className={"w-full h-full scrollbar-none items-center justify-center"}
                            facts={[
                                {label: "Attire", value: "Vintage "},
                                {label: "Cost", value: "$89pp"},
                                {label: "Attire", value: "Vintage "},
                                {label: "Cost", value: "$89pp"},
                                {label: "Attire", value: "Vintage"},
                            ]}
                        />

                    </div>
                </div>
            </section>

            <section className="flex flex-col w-full px-4 sm:px-8 py-14 bg-white">
                <EventDetailCard
                    className={"w-full max-w-4xl mx-auto"}
                    bgClassName={"bg-slate-900/90"}
                    gold={"#e8b4b8"}
                    goldHighlight={"#fff5f5"}
                    brackets={true}
                    facts={[
                        {label: "Attire", value: "Vintage"},
                        {label: "Cost", value: "$120pp"},
                        {
                            image: "/media-photos/0R7A8403.jpg",
                            alt: "Guests dancing at Bar Bambi",
                        },
                        {label: "Doors", value: "8:00pm"},
                    ]}
                >
                    <div className={"lowercase items-center justify-center flex flex-col gap-y-10"}>
                        <p>Bar BAMBI IS A LATE NIGHT BAR SERVING ITALIAN COCKTAILS, WINE, SHARE PLATES & MUSIC THURSDAY
                            – SUNDAY NIGHT. FOR FIRST DATES, DINNER DATES, BIRTHDAY DATES AND OFFICE PARTY DATES.</p>
                        <p>BAR BAMBI TAKES BOOTH & TABLE BOOKINGS FOR TWO RIGHT UP TO GROUPS OF 250. WALK-INS ARE ALWAYS
                            WELCOME SUBJECT TO CAPACITY. </p>
                    </div>
                </EventDetailCard>
            </section>

        </div>
    );
};

export default Upcoming;
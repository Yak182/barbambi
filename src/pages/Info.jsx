import VideoPlayer from "@/components/VideoPlayer.jsx";
import GooeyEffect from "@/components/GooeyEffect/index.jsx";
import Buttons from "@/components/Buttons.jsx";
import VibeCard from "@/components/VibeCard.jsx";
import ScrollingText from "@/components/ScrollingText.jsx";

const Info = () => {
    return (
        <GooeyEffect
            src={"/gradient-bg.png"}
            hoverSrc="/media-videos/Grey-Goose_2.mp4"
            className="w-full min-h-screen overflow-hidden"
            childrenClassName="w-full"
        >
            <div className={"flex flex-col items-center justify-center mx-auto p-4 my-20"}>


                <div className={"paragraph-styles hover:bg-slate-900/45 transition-colors duration-300 rounded"}>
                    <h1 className="font-['Syne',sans-serif] font-extrabold uppercase tracking-tight text-bar-bambi-gold text-4xl md:text-7xl text-center">
                        THE NIGHT STARTS AT BAR BAMBI
                    </h1>
                </div>


                <div className="relative my-10 w-full max-w-7xl">
                    <div className="pointer-events-none absolute inset-x-[-30vw] top-1/2 z-0 -translate-y-1/2">
                        <ScrollingText
                            items={["Bar Bambi", "Bambi TESTING", "Dinner With a Vibe", "Your Table is Your Ticket"]}
                            speed={70}
                            rules={false}
                            fade={false}
                            itemClassName="!text-6xl md:!text-8xl !text-white/50 !tracking-tight "
                        />
                        <ScrollingText
                            items={["Bar Bambi", "Bambi TESTING", "Dinner With a Vibe", "Your Table is Your Ticket"]}
                            speed={70}
                            direction={"right"}
                            rules={false}
                            fade={false}
                            itemClassName="!text-6xl md:!text-8xl !text-white/50 !tracking-tight"
                        />

                    </div>

                    <VideoPlayer
                        src="/media-videos/bambi-video.mov"
                        frameClassName="w-full overflow-hidden h-[400px] max-w-full"
                        className="relative z-10"
                        autoPlay
                    />
                </div>


                <div
                    className={"paragraph-styles hover:bg-slate-900/45 transition-colors duration-300 rounded"}>
                    <h1 className={"font-['Syne',sans-serif] font-extrabold uppercase tracking-tight text-bar-bambi-gold text-4xl md:text-7xl text-center"}>
                        Step
                        into Bar bambi Restaurant, where your night begins with flavour and ends on the dancefloor. Our
                        unique
                        dining concept fuses Japanese precision with Mediterranean soul, crafted for those who live to
                        savour every moment.</h1>
                </div>

                <div className={"my-30"}>
                    <Buttons label={"book now"} to={"/book-now"}
                             className={"!w-[400px]  "}
                    />
                </div>

                <div className={"paragraph-styles hover:bg-slate-900/45 transition-colors duration-300 rounded"}>
                    <h1 className={"font-['Syne',sans-serif] font-extrabold uppercase tracking-tight text-bar-bambi-gold text-4xl md:text-7xl text-center"}>
                        EAT. DRINK. DANCE. REPEAT.
                    </h1>
                </div>

                <div className={"flex items-center justify-center max-w-8xl pt-10 pb-15 "}>
                    <VibeCard
                        title="Dinner With a Vibe"
                        // href=""
                        image="/media-photos/0R7A8403.jpg"
                        imageAlt="Dinner with a vibe"
                        description="As the sun sets, the energy rises, The energy Rise, the vibe rises. "
                        cardClassName={"bg-transparent"}
                        className={""}
                    />
                    <VibeCard
                        title="Your Table is Your Ticket"
                        // href=""
                        image="/media-photos/0R7A0366.jpg"
                        imageAlt="Dinner with a vibe"
                        description="book your dinner and get a complimentary access to the club"
                        cardClassName={"bg-transparent"}

                    />
                </div>


            </div>
        </GooeyEffect>
    )
}
export default Info

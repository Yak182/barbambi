import Buttons from "../components/Buttons.jsx";
import GooeyEffect from "@/components/GooeyEffect/index.jsx";
import Gif from "@/components/Gif.jsx";
import useMediaQuery from "@/lib/useMediaQuery";

const HomePageV2 = () => {
    const isDesktop = useMediaQuery("(min-width: 1100px)");

    return (
        <GooeyEffect
            src={"/gradient-bg.png"}
            hoverSrc="/media-videos/Grey-Goose_2.mp4"
            className="w-full h-screen"
            childrenClassName="w-full h-full relative object-contain bg-gradient-to-b from-slate-700 via-slate-700/70 to-transparent "
            isVideo={true}
        >
            <div className="flex flex-col lg:flex-row w-full h-full absolute inset-0">
                <div className="relative w-full lg:w-1/2 h-full overflow-hidden z-10">
                    {isDesktop ? (
                        <video
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover"
                        >
                            <source src="/media-videos/GOLDEN.mov" type="video/mp4"/>
                        </video>
                    ) : (
                        <img
                            src="/media-photos/diningwithPEOPLE.jpeg"
                            alt=""
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/90 to-transparent"/>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row w-full h-full relative z-10">
                <div
                    className="flex flex-col items-center justify-start lg:justify-center w-full lg:w-1/2 h-full gap-y-6 sm:gap-y-8 px-6 py-8 sm:py-10 overflow-y-auto pointer-events-auto">
                    <div className="flex flex-col items-start justify-start w-full max-w-[612px] space-y-4 shrink-0">
                        <Gif className={"hover-wipe"}/>
                    </div>

                    <div className="flex flex-col lg:hidden items-center gap-y-4 sm:gap-y-6 w-full pb-10">
                        <Buttons label="book now" to="/book-now" hoverSrc="/example_image.jpg"/>
                        <Buttons label={`Thursday <br /> Pasta Party`} to={"/thursday-pasta-party"}/>
                        <Buttons label={"FRIDAYS LIVE"} to={"/Fridays-Live"}/>
                        <Buttons label={`saturday <br /> dinner & disco`} to={"/Saturday-Dinner-and-Disco"}/>
                        <Buttons label={`sunday<br />Sessions`} to={"/sunday-sessions"}/>
                        <Buttons label={`Bambi <br /> brunch`} to={"/"}/>
                        <Buttons label={`bottomless<br /> pasta party`} to={""}/>
                        <Buttons label={`party like its<br /> your birthday`} to={"/upcoming"}/>
                    </div>
                </div>

                <div
                    className="hidden lg:flex lg:flex-col xl:flex-row  [align-items:safe_center] justify-center w-1/2 h-full gap-x-6 lg:gap-y-10 xl:gap-x-20 xl:gap-y-0 p-6 xl:p-10 2xl:p-20 overflow-y-auto pointer-events-auto">
                    <div className="flex flex-col gap-y-6 xl:gap-y-20">
                        <Buttons label="book now" to="/book-now" hoverSrc="/example_image.jpg"/>
                        <Buttons label={`Thursday <br /> Pasta Party`} to={"/thursday-pasta-party"}
                                 hoverSrc={"/40fc0d67-eb9b-4f88-b2ac-8a0a004d636b.jpeg"}/>
                        <Buttons label={"FRIDAYS LIVE"} to={"/Fridays-Live"}
                                 hoverSrc={"/media-photos/diningwithPEOPLE.jpeg"}/>
                        <Buttons label={`saturday <br /> dinner & disco`} to={"/Saturday-Dinner-and-Disco"}
                                 hoverSrc={"/media-photos/diningwithPEOPLE.jpeg"}/>
                    </div>
                    <div className="flex flex-col gap-y-6 xl:gap-y-20">
                        <Buttons label={`sunday<br />Sessions`} to={"/sunday-sessions"}
                                 hoverSrc={"/media-photos/diningwithPEOPLE.jpeg"}/>
                        <Buttons label={`Bambi <br /> brunch`} to={"/"}
                                 hoverSrc={"/media-photos/diningwithPEOPLE.jpeg"}/>
                        <Buttons label={`bottomless<br /> pasta party`} to={""}
                                 hoverSrc={"/media-photos/diningwithPEOPLE.jpeg"}/>
                        <Buttons label={`party like its<br /> your birthday`} to={"/upcoming"}
                                 hoverSrc={"/media-photos/diningwithPEOPLE.jpeg"}/>
                    </div>
                </div>
            </div>
        </GooeyEffect>
    )
}
export default HomePageV2
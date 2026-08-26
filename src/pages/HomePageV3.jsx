import Buttons from "../components/Buttons.jsx";
import GooeyEffect from "@/components/GooeyEffect/index.jsx";
import Gif from "@/components/Gif.jsx";
import useMediaQuery from "@/lib/useMediaQuery";

const HomePageV3 = () => {
    const isDesktop = useMediaQuery("(min-width: 1024px)");

    return (
        <div className="relative w-full h-screen overflow-hidden">
            {isDesktop ? (
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover z-0"
                >
                    <source src="/media-videos/GOLDEN.mov" type="video/mp4"/>
                </video>
            ) : (
                <img
                    src="/media-photos/diningwithPEOPLE.jpeg"
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover z-0"
                />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/90 to-transparent"/>

            <div className="absolute inset-0 hidden lg:flex w-full h-full z-10">
                <div className="w-1/2 h-full"/>
                <div className="w-1/2 h-full">
                    <GooeyEffect
                        src={"/gradient-bg.png"}
                        className="w-full h-full"
                        childrenClassName="w-full h-full flex [align-items:safe_center] justify-center gap-x-6 xl:gap-x-20 p-6 xl:p-10 2xl:p-20 overflow-y-auto"
                    >
                        <div className="flex flex-col gap-y-6 xl:gap-y-20">
                            <Buttons label="book now" to="/book-now"/>
                            <Buttons label={`Thursday <br /> Pasta Party`} to={"/thursday-pasta-party"}/>
                            <Buttons label={"FRIDAYS LIVE"} to={"/Fridays-Live"}/>
                            <Buttons label={`saturday <br /> dinner & disco`} to={"/Saturday-Dinner-and-Disco"}/>
                        </div>
                        <div className="flex flex-col gap-y-6 xl:gap-y-20">
                            <Buttons label={`sunday<br />Sessions`} to={"/sunday-sessions"}/>
                            <Buttons label={`Bambi <br /> brunch`} to={"/"}/>
                            <Buttons label={`bottomless<br /> pasta party`} to={""}/>
                            <Buttons label={`party like its<br /> your birthday`} to={"/upcoming"}/>
                        </div>
                    </GooeyEffect>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row w-full h-full relative z-20 pointer-events-none">
                <div
                    className="flex flex-col items-center justify-start lg:justify-center w-full lg:w-1/2 h-full gap-y-6 sm:gap-y-8 px-6 py-8 sm:py-10 overflow-y-auto pointer-events-auto">
                    <div className="flex flex-col items-start justify-start w-full max-w-[612px] space-y-4 shrink-0">
                        <Gif className={"hover-wipe"}/>
                    </div>

                    <div className="flex lg:hidden flex-col items-center gap-y-4 sm:gap-y-6 w-full pb-10">
                        <Buttons label={"book now"} to="/book-now" hoverSrc="/example_image.jpg"/>
                        <Buttons label={`Thursday <br />`} to={"/thursday-pasta-party"}/>
                        <Buttons label={"FRIDAYS LIVE"} to={"/Fridays-Live"}/>
                        <Buttons label={`saturday <br /> dinner & disco`} to={"/Saturday-Dinner-and-Disco"}/>
                        <Buttons label={`sunday<br />Sessions`} to={"/sunday-sessions"}/>
                        <Buttons label={`Bambi <br /> brunch`} to={"/"}/>
                        <Buttons label={`bottomless<br /> pasta party`} to={""}/>
                        <Buttons label={`party like its<br /> your birthday`} to={"/upcoming"}/>
                    </div>
                </div>

            </div>
        </div>
    )
}
export default HomePageV3
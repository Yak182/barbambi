import HeaderNews from "@/components/Header-News.jsx";
import Selectors from "@/components/selectors.jsx";
import GooeyEffect from "@/components/GooeyEffect/index.jsx";
import useMediaQuery from "@/lib/useMediaQuery";

const BG_SRC = "/media-photos/2c38d26b-ba88-48bf-bc3c-c49115efc166.jpeg";
const BG_HOVER_SRC = "/media-photos/0d266c68-7939-46f8-90e1-903f14fa4a5e.jpeg";

const BookNow = () => {
    const isDesktop = useMediaQuery('(min-width: 640px)')

    const header = <HeaderNews title={"Book Now"} className={"!mb-10"}/>

    const copy = (
        <div className={"flex flex-col pt-10"}>
            <div
                className={"paragraph-styles mx-auto! min-w-62 sm:w-full lowercase text-lg font-bold text-center flex flex-col items-center justify-center "}>
                <div
                    className={"flex flex-col bg-slate-900/45 sm:bg-transparent sm:hover:bg-slate-900/45 transition-colors duration-300 rounded gap-6 sm:p-6"}>
                    <p>BAR BAMBI IS A LATE NIGHT BAR SERVING ITALIAN COCKTAILS, WINE,
                        SHARE
                        PLATES & MUSIC THURSDAY - SUNDAY NIGHT.</p>
                    <p>FOR FIRST DATES, DINNER DATES, BIRTHDAY DATES AND OFFICE PARTY DATES. <br/>
                        BAR BAMBI TAKES BOOTH & TABLE BOOKINGS FOR TWO RIGHT UP TO GROUPS OF 250.</p>
                    <p>WALK-INS ARE ALWAYS WELCOME SUBJECT TO CAPACITY.</p>
                    <p>FEEL FREE TO CONTACT OUR FRIENDLY CONCIERGE IF YOU CANNOT SEE THE BOOKING SIZE YOU ARE
                        AFTER.</p>
                    <p>DRINK OR DINE 'TIL LATE</p>
                </div>
            </div>


            <div className="flex justify-center gap-20 py-14">
                <Selectors title={"book now"} target={"_blank"}/>
                <Selectors title={"Enquire"}/>
            </div>
        </div>
    )

    if (isDesktop) {
        return (
            <GooeyEffect
                src={BG_SRC}
                hoverSrc={BG_HOVER_SRC}
                className="min-h-screen w-full overflow-hidden"
                childrenClassName="flex flex-col items-center justify-center w-full min-h-screen"
            >
                {header}
                {copy}
            </GooeyEffect>
        )
    }

    return (
        <div>
            {header}
            <GooeyEffect
                src={BG_SRC}
                hoverSrc={BG_HOVER_SRC}
                className=" min-h-screen items-center justify-center"
                childrenClassName="w-full"
            >
                {copy}
            </GooeyEffect>
        </div>
    )
}
export default BookNow

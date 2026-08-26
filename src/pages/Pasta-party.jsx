import HeaderNews from "../components/Header-News.jsx";
import Selectors from "../components/selectors.jsx";
import VideoPlayer from "../components/VideoPlayer.jsx";
import GooeyEffect from "@/components/GooeyEffect/index.jsx";

const PastaParty = () => {
    return (

        <GooeyEffect
            src={"/gradient-bg.png"}
            hoverSrc={"/media-photos/diningwithPEOPLE.jpeg"}
            className="w-full min-h-screen bg-gradient-to-t from-black/90 via-black/20 to-transparent"
            childrenClassName="w-full"
        >
            <div className={"flex flex-col items-center justify-center mx-auto mb-40"}>
                <div
                    className={"flex flex-col items-center hover:bg-black/35  transition-colors duration-300 rounded-2xl"}>
                    <HeaderNews title={"Thursday Pasta Party"}
                                className={"!py-2  "}/>
                    <p className={"paragraph-styles font-bold text-lg !mt-[-25px]"}>8pm - late</p>
                </div>

                <VideoPlayer src="/media-videos/bambi-video.mov" autoPlay={true}
                             className={"w-full h-full mt-10 rounded-2xl"}/>

                <div
                    className={"flex flex-col hover:bg-black/35 transition-colors duration-300 items-center justify-center gap-6 p-4 rounded"}>
                    <p>Join us every week, presented by Panda Thursdays at your favourite laneway venue, Bar Bambi.</p>

                    <p>Featuring our bottomless pasta party package at $69pp showcasing some of our famous dishes of
                        Vodka Pasta and a Limoncello Spritz.</p>
                    
                    <p>With a mix of RNB tunes into house classics, it’s the perfect night to kickstart the weekend
                        early.</p>
                </div>

                <div className={"flex justify-center mt-10"}>
                    <Selectors title={"Book now"} className={"!w-[250px] !text-lg "}/>
                </div>
            </div>
        </GooeyEffect>
    )
}
export default PastaParty

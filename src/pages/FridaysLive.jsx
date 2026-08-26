import GooeyEffect from "@/components/GooeyEffect/index.jsx";
import {Canvas} from "@react-three/fiber";
import {Box} from "@react-three/drei";

const FridaysLive = () => {
    return (
        <GooeyEffect
            src={"/media-photos/68cdc682-a009-4b0a-8809-78c13363075f.jpeg"}
            hoverSrc="/media-photos/021105e9-26c6-4a31-8a5b-d34172136fa0.jpeg"
            className=" min-h-screen items-center  justify-center overflow-hidden sm:mx-150"
            childrenClassName="w-full"
        >
            <div>

            </div>
        </GooeyEffect>
    )
}
export default FridaysLive

import {Canvas} from "@react-three/fiber";
import {Box} from "@react-three/drei";

const Saturday = () => {
    return (
        <section className={"flex justify-center "}>
            <Canvas id={"canvas"} className={"w-full h-full bg-red-500"}>
                <Box position={[-1, 1, 0]}></Box>
            </Canvas>
        </section>
    )
}
export default Saturday



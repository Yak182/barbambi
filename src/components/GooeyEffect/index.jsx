import { useEffect, useRef, useMemo } from 'react'
import Scene from './Scene'
import useMediaQuery from '@/lib/useMediaQuery'

const VIDEO_EXTENSIONS = ['.mp4', '.webm', '.mov', '.ogg', '.ogv']

export default function GooeyEffect({
										src,
										hoverSrc,
										isHoverVideo,
										className,
										children,
										childrenClassName,
										style,
									}) {
	const imageRef = useRef(null)
	const hoverImageRef = useRef(null)
	const hoverVideoRef = useRef(null)
	const containerRef = useRef(null)
	const sceneRef = useRef(null)

	const hoverIsVideo = useMemo(() => {
		if (typeof isHoverVideo === 'boolean') return isHoverVideo
		if (!hoverSrc) return false
		const clean = hoverSrc.split('?')[0].toLowerCase()
		return VIDEO_EXTENSIONS.some(ext => clean.endsWith(ext))
	}, [hoverSrc, isHoverVideo])

	// Hover video is only ever visible via a :hover-driven distortion effect,
	// which touch devices can't trigger — skip fetching it there entirely.
	const canHoverVideo = useMediaQuery('(hover: hover) and (pointer: fine)')
	const shouldLoadHoverVideo = hoverIsVideo && canHoverVideo

	const hoverRef = shouldLoadHoverVideo ? hoverVideoRef : hoverImageRef

	useEffect(() => {
		const initScene = () => {
			if (!sceneRef.current && imageRef.current) {
				sceneRef.current = new Scene(imageRef.current, containerRef.current, hoverRef.current)
			}
		}

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					if (imageRef.current && imageRef.current.complete) {
						initScene()
					} else if (imageRef.current) {
						imageRef.current.onload = initScene
					}
					if (shouldLoadHoverVideo) {
						hoverVideoRef.current?.load()
					}
				} else {
					sceneRef.current?.destroy()
					sceneRef.current = null
					if (shouldLoadHoverVideo) {
						hoverVideoRef.current?.pause()
					}
				}
			},
			{ threshold: 0.1 }
		)

		if (containerRef.current) {
			observer.observe(containerRef.current)
		}

		return () => {
			observer.disconnect()
			sceneRef.current?.destroy()
			sceneRef.current = null
		}
	}, [shouldLoadHoverVideo])

	return (
		<div ref={containerRef} className={`relative ${className}`} style={style}>
			<img
				ref={imageRef}
				src={src}
				crossOrigin="anonymous"
				className="absolute inset-0 w-full h-full opacity-0 object-center object-contain "
				alt={""}
			/>
			{hoverSrc && (
				hoverIsVideo ? (
					shouldLoadHoverVideo && (
						<video
							ref={hoverVideoRef}
							src={hoverSrc}
							crossOrigin="anonymous"
							muted
							loop
							playsInline
							preload="auto"
							className="absolute inset-0 w-full h-full opacity-0 object-center"
						/>
					)
				) : (
					<img
						ref={hoverImageRef}
						src={hoverSrc}
						crossOrigin="anonymous"
						className="absolute inset-0 w-full h-full opacity-0 object-center object-contain"
						alt={""}
					/>
				)
			)}
			{children && (
				<div className={`relative z-50 ${childrenClassName}`}>
					{children}
				</div>
			)}
		</div>
	)
}
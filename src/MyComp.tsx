import React from 'react';
import {
	AbsoluteFill,
	Img,
	Sequence,
	useCurrentFrame,
	useVideoConfig,
	interpolate,
	spring,
	staticFile,
	Easing,
} from 'remotion';

// ── Nothing brand palette ──
const BLACK = '#000000';
const WHITE = '#ffffff';
const GREY_MID = '#888888';
const RED_ACCENT = '#d71921';
const DOT_COLOR = '#333333';

// ── Product data ──
const PRODUCTS = [
	{
		image: '0000s_0038_CMF-Watch-Pro-2-Grey.webp',
		name: 'CMF Watch Pro 2',
		price: '₹4,999',
		tagline: 'Designed to stand out.',
		category: 'WATCH',
	},
	{
		image: '0000s_0074_CMF-Buds-2a-case-lightgrey.webp',
		name: 'CMF Buds 2a',
		price: '₹2,499',
		tagline: 'Sound reinvented.',
		category: 'AUDIO',
	},
	{
		image: 'CMF_Headphone1-light-grey.webp',
		name: 'CMF Headphone 1',
		price: '₹3,499',
		tagline: 'Immersive clarity.',
		category: 'AUDIO',
	},
	{
		image: 'Phone-4a-Pro-Pink.webp',
		name: 'Phone (4a) Pro',
		price: '₹39,999',
		tagline: 'Pure instinct.',
		category: 'PHONE',
	},
	{
		image: 'Phone-4a-Pro-White.webp',
		name: 'Phone (4a) Pro',
		price: '₹39,999',
		tagline: 'Tech is fun again.',
		category: 'PHONE',
	},
];

const PRODUCT_DURATION = 90; // frames per product
const INTRO_DURATION = 60;
const OUTRO_DURATION = 60;

// ── Dot grid background ──
const DotGrid: React.FC<{opacity: number}> = ({opacity}) => {
	const dots: {x: number; y: number}[] = [];
	for (let row = 0; row < 20; row++) {
		for (let col = 0; col < 35; col++) {
			dots.push({x: col * 56 + 28, y: row * 56 + 28});
		}
	}
	return (
		<svg
			width={1920}
			height={1080}
			style={{position: 'absolute', top: 0, left: 0, opacity}}
		>
			{dots.map((d, i) => (
				<circle key={i} cx={d.x} cy={d.y} r={1.5} fill={DOT_COLOR} />
			))}
		</svg>
	);
};

// ── Geometric accent lines ──
const AccentLines: React.FC<{frame: number; progress: number}> = ({
	progress,
}) => {
	const lineLen = progress * 400;
	return (
		<svg
			width={1920}
			height={1080}
			style={{position: 'absolute', top: 0, left: 0}}
		>
			{/* Top-left corner lines */}
			<line
				x1={80}
				y1={80}
				x2={80 + lineLen}
				y2={80}
				stroke={WHITE}
				strokeWidth={1}
				opacity={0.15}
			/>
			<line
				x1={80}
				y1={80}
				x2={80}
				y2={80 + lineLen * 0.6}
				stroke={WHITE}
				strokeWidth={1}
				opacity={0.15}
			/>
			{/* Bottom-right corner lines */}
			<line
				x1={1840}
				y1={1000}
				x2={1840 - lineLen}
				y2={1000}
				stroke={WHITE}
				strokeWidth={1}
				opacity={0.15}
			/>
			<line
				x1={1840}
				y1={1000}
				x2={1840}
				y2={1000 - lineLen * 0.6}
				stroke={WHITE}
				strokeWidth={1}
				opacity={0.15}
			/>
			{/* Red accent dash */}
			<line
				x1={80}
				y1={84}
				x2={80 + Math.min(lineLen, 60)}
				y2={84}
				stroke={RED_ACCENT}
				strokeWidth={3}
				opacity={progress}
			/>
		</svg>
	);
};

// ── Intro scene ──
const IntroScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const logoScale = spring({
		fps,
		frame,
		config: {damping: 14, stiffness: 80},
	});

	const taglineOpacity = interpolate(frame, [25, 45], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const taglineY = interpolate(frame, [25, 45], [30, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const lineProgress = interpolate(frame, [5, 40], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const dotOpacity = interpolate(frame, [0, 20], [0, 0.4], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill style={{background: BLACK}}>
			<DotGrid opacity={dotOpacity} />
			<AccentLines frame={frame} progress={lineProgress} />
			<AbsoluteFill
				style={{
					justifyContent: 'center',
					alignItems: 'center',
				}}
			>
				{/* Nothing wordmark */}
				<div
					style={{
						transform: `scale(${logoScale})`,
						fontSize: 120,
						fontFamily:
							'"Helvetica Neue", Arial, Helvetica, sans-serif',
						fontWeight: 200,
						color: WHITE,
						letterSpacing: 30,
						textTransform: 'uppercase',
					}}
				>
					Nothing
				</div>

				{/* Red underline */}
				<div
					style={{
						width: interpolate(frame, [10, 35], [0, 200], {
							extrapolateLeft: 'clamp',
							extrapolateRight: 'clamp',
						}),
						height: 3,
						background: RED_ACCENT,
						marginTop: 20,
					}}
				/>

				<div
					style={{
						opacity: taglineOpacity,
						transform: `translateY(${taglineY}px)`,
						fontSize: 28,
						fontFamily:
							'"Helvetica Neue", Arial, Helvetica, sans-serif',
						fontWeight: 300,
						color: GREY_MID,
						letterSpacing: 10,
						textTransform: 'uppercase',
						marginTop: 30,
					}}
				>
					Tech is fun again
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// ── Product showcase scene ──
const ProductScene: React.FC<{
	product: (typeof PRODUCTS)[number];
	index: number;
}> = ({product, index}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const isEven = index % 2 === 0;

	// Product image animation
	const imgScale = spring({
		fps,
		frame: Math.max(0, frame - 5),
		config: {damping: 14, stiffness: 60},
	});
	const imgX = interpolate(
		spring({
			fps,
			frame,
			config: {damping: 18, stiffness: 60},
		}),
		[0, 1],
		[isEven ? -200 : 200, 0],
		{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
	);

	// Text animations - staggered entrance
	const categoryOpacity = interpolate(frame, [15, 30], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const categoryX = interpolate(frame, [15, 30], [isEven ? 40 : -40, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const nameOpacity = interpolate(frame, [22, 38], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const nameY = interpolate(frame, [22, 38], [40, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const taglineOpacity = interpolate(frame, [32, 48], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const priceOpacity = interpolate(frame, [40, 55], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const priceScale = spring({
		fps,
		frame: Math.max(0, frame - 40),
		config: {damping: 12, stiffness: 100},
	});

	// Decorative line that draws in
	const lineWidth = interpolate(frame, [10, 50], [0, 300], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.out(Easing.cubic),
	});

	// Floating subtle rotation for product
	const floatY = Math.sin(frame * 0.06) * 8;

	// Dot grid
	const dotOpacity = interpolate(frame, [0, 15], [0, 0.3], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	// Exit animation
	const exitOpacity = interpolate(frame, [75, 90], [1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const exitScale = interpolate(frame, [75, 90], [1, 0.95], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const textSide = isEven ? 'right' : 'left';

	return (
		<AbsoluteFill
			style={{
				background: BLACK,
				opacity: exitOpacity,
				transform: `scale(${exitScale})`,
			}}
		>
			<DotGrid opacity={dotOpacity} />

			{/* Geometric accent circle behind product */}
			<div
				style={{
					position: 'absolute',
					left: isEven ? '15%' : '55%',
					top: '50%',
					transform: `translate(-50%, -50%) scale(${imgScale * 0.9})`,
					width: 500,
					height: 500,
					borderRadius: '50%',
					border: `1px solid ${DOT_COLOR}`,
					opacity: 0.4,
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: isEven ? '15%' : '55%',
					top: '50%',
					transform: `translate(-50%, -50%) scale(${imgScale * 0.7})`,
					width: 600,
					height: 600,
					borderRadius: '50%',
					border: `1px solid ${DOT_COLOR}`,
					opacity: 0.2,
				}}
			/>

			{/* Product image */}
			<div
				style={{
					position: 'absolute',
					left: isEven ? '5%' : '45%',
					top: '50%',
					transform: `translate(${imgX}px, calc(-50% + ${floatY}px)) scale(${imgScale})`,
					width: '45%',
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
				}}
			>
				<Img
					src={staticFile(product.image)}
					style={{
						maxWidth: '80%',
						maxHeight: 600,
						objectFit: 'contain',
						filter: `drop-shadow(0 20px 60px rgba(0,0,0,0.8))`,
					}}
				/>
			</div>

			{/* Text content */}
			<div
				style={{
					position: 'absolute',
					[textSide === 'right' ? 'right' : 'left']: '8%',
					top: '50%',
					transform: 'translateY(-50%)',
					width: '38%',
					display: 'flex',
					flexDirection: 'column',
					alignItems:
						textSide === 'right' ? 'flex-end' : 'flex-start',
					textAlign: textSide === 'right' ? 'right' : 'left',
				}}
			>
				{/* Category tag */}
				<div
					style={{
						opacity: categoryOpacity,
						transform: `translateX(${categoryX}px)`,
						fontSize: 16,
						fontFamily:
							'"Helvetica Neue", Arial, Helvetica, sans-serif',
						fontWeight: 500,
						color: RED_ACCENT,
						letterSpacing: 6,
						textTransform: 'uppercase',
						marginBottom: 16,
					}}
				>
					{product.category}
				</div>

				{/* Product name */}
				<div
					style={{
						opacity: nameOpacity,
						transform: `translateY(${nameY}px)`,
						fontSize: 72,
						fontFamily:
							'"Helvetica Neue", Arial, Helvetica, sans-serif',
						fontWeight: 200,
						color: WHITE,
						lineHeight: 1.1,
						marginBottom: 16,
					}}
				>
					{product.name}
				</div>

				{/* Decorative line */}
				<div
					style={{
						width: lineWidth,
						height: 2,
						background: `linear-gradient(${textSide === 'right' ? '270deg' : '90deg'}, ${RED_ACCENT}, transparent)`,
						marginBottom: 20,
						alignSelf:
							textSide === 'right' ? 'flex-end' : 'flex-start',
					}}
				/>

				{/* Tagline */}
				<div
					style={{
						opacity: taglineOpacity,
						fontSize: 24,
						fontFamily:
							'"Helvetica Neue", Arial, Helvetica, sans-serif',
						fontWeight: 300,
						color: GREY_MID,
						letterSpacing: 2,
						marginBottom: 30,
					}}
				>
					{product.tagline}
				</div>

				{/* Price */}
				<div
					style={{
						opacity: priceOpacity,
						transform: `scale(${priceScale})`,
						fontSize: 44,
						fontFamily:
							'"Helvetica Neue", Arial, Helvetica, sans-serif',
						fontWeight: 400,
						color: WHITE,
					}}
				>
					{product.price}
				</div>

				{/* "Shop now" pill */}
				<div
					style={{
						opacity: priceOpacity,
						marginTop: 24,
						padding: '12px 36px',
						border: `1px solid ${WHITE}`,
						borderRadius: 30,
						fontSize: 16,
						fontFamily:
							'"Helvetica Neue", Arial, Helvetica, sans-serif',
						fontWeight: 400,
						color: WHITE,
						letterSpacing: 4,
						textTransform: 'uppercase',
					}}
				>
					Shop Now
				</div>
			</div>

			{/* Product number indicator */}
			<div
				style={{
					position: 'absolute',
					bottom: 60,
					left: '50%',
					transform: 'translateX(-50%)',
					display: 'flex',
					gap: 12,
					alignItems: 'center',
				}}
			>
				{PRODUCTS.map((_, i) => (
					<div
						key={i}
						style={{
							width: i === index ? 32 : 8,
							height: 8,
							borderRadius: 4,
							background: i === index ? RED_ACCENT : DOT_COLOR,
							transition: 'all 0.3s',
						}}
					/>
				))}
			</div>
		</AbsoluteFill>
	);
};

// ── Outro scene ──
const OutroScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const scale = spring({
		fps,
		frame,
		config: {damping: 14, stiffness: 80},
	});

	const urlOpacity = interpolate(frame, [25, 45], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const lineProgress = interpolate(frame, [5, 40], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const dotOpacity = interpolate(frame, [0, 20], [0, 0.4], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill style={{background: BLACK}}>
			<DotGrid opacity={dotOpacity} />
			<AccentLines frame={frame} progress={lineProgress} />
			<AbsoluteFill
				style={{justifyContent: 'center', alignItems: 'center'}}
			>
				<div
					style={{
						transform: `scale(${scale})`,
						textAlign: 'center',
					}}
				>
					<div
						style={{
							fontSize: 100,
							fontFamily:
								'"Helvetica Neue", Arial, Helvetica, sans-serif',
							fontWeight: 200,
							color: WHITE,
							letterSpacing: 25,
							textTransform: 'uppercase',
						}}
					>
						Nothing
					</div>
					<div
						style={{
							width: interpolate(frame, [10, 35], [0, 200], {
								extrapolateLeft: 'clamp',
								extrapolateRight: 'clamp',
							}),
							height: 3,
							background: RED_ACCENT,
							margin: '20px auto',
						}}
					/>
					<div
						style={{
							opacity: urlOpacity,
							fontSize: 22,
							fontFamily:
								'"Helvetica Neue", Arial, Helvetica, sans-serif',
							fontWeight: 300,
							color: GREY_MID,
							letterSpacing: 8,
							marginTop: 10,
						}}
					>
						in.nothing.tech
					</div>
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// ── Main Composition ──
export const MyComp: React.FC = () => {
	return (
		<AbsoluteFill style={{background: BLACK}}>
			{/* Intro */}
			<Sequence from={0} durationInFrames={INTRO_DURATION}>
				<IntroScene />
			</Sequence>

			{/* Product showcases */}
			{PRODUCTS.map((product, i) => (
				<Sequence
					key={i}
					from={INTRO_DURATION + i * PRODUCT_DURATION}
					durationInFrames={PRODUCT_DURATION}
				>
					<ProductScene product={product} index={i} />
				</Sequence>
			))}

			{/* Outro */}
			<Sequence
				from={INTRO_DURATION + PRODUCTS.length * PRODUCT_DURATION}
				durationInFrames={OUTRO_DURATION}
			>
				<OutroScene />
			</Sequence>
		</AbsoluteFill>
	);
};

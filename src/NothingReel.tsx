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
const RED = '#d71921';
const GREY = '#888888';
const BORDER = '#222222';

// ── Products ──
const PRODUCTS = [
	{
		image: 'Phone-4a-Pro-Pink.webp',
		name: 'Phone (4a) Pro',
		price: '₹39,999',
		tagline: 'Pure instinct.',
		category: 'PHONE',
		accent: '#ec4899',
	},
	{
		image: 'Phone-4a-Pro-White.webp',
		name: 'Phone (4a) Pro',
		price: '₹39,999',
		tagline: 'Tech is fun again.',
		category: 'PHONE',
		accent: '#e0e0e0',
	},
	{
		image: 'CMF_Headphone1-light-grey.webp',
		name: 'CMF Headphone 1',
		price: '₹3,499',
		tagline: 'Immersive clarity.',
		category: 'AUDIO',
		accent: '#60a5fa',
	},
	{
		image: '0000s_0074_CMF-Buds-2a-case-lightgrey.webp',
		name: 'CMF Buds 2a',
		price: '₹2,499',
		tagline: 'Sound reinvented.',
		category: 'AUDIO',
		accent: '#a78bfa',
	},
	{
		image: '0000s_0038_CMF-Watch-Pro-2-Grey.webp',
		name: 'CMF Watch Pro 2',
		price: '₹4,999',
		tagline: 'Designed to stand out.',
		category: 'WATCH',
		accent: '#34d399',
	},
];

// 30s = 900 frames total
// Intro: 0–80   (2.7s)
// 5 products × 136f = 680f  (80–760)
// Outro: 760–900 (4.7s)
const INTRO_END = 80;
const PROD_DUR = 136;
const OUTRO_START = INTRO_END + PRODUCTS.length * PROD_DUR; // 760

// ── Dot matrix background ──
const Dots: React.FC<{opacity: number}> = ({opacity}) => {
	const dots = [];
	for (let r = 0; r < 18; r++) {
		for (let c = 0; c < 32; c++) {
			dots.push(
				<circle key={`${r}-${c}`} cx={c * 60 + 30} cy={r * 60 + 30} r={1.5} fill="#2a2a2a" />,
			);
		}
	}
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity}}>
			{dots}
		</svg>
	);
};

// ── Corner brackets ──
const Brackets: React.FC<{progress: number}> = ({progress}) => {
	const len = progress * 120;
	const lw = 1.5;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			{/* TL */}
			<line x1={80} y1={80} x2={80 + len} y2={80} stroke={WHITE} strokeWidth={lw} opacity={0.3} />
			<line x1={80} y1={80} x2={80} y2={80 + len * 0.7} stroke={WHITE} strokeWidth={lw} opacity={0.3} />
			<line x1={80} y1={84} x2={80 + Math.min(len, 50)} y2={84} stroke={RED} strokeWidth={3} opacity={progress} />
			{/* TR */}
			<line x1={1840} y1={80} x2={1840 - len} y2={80} stroke={WHITE} strokeWidth={lw} opacity={0.3} />
			<line x1={1840} y1={80} x2={1840} y2={80 + len * 0.7} stroke={WHITE} strokeWidth={lw} opacity={0.3} />
			{/* BL */}
			<line x1={80} y1={1000} x2={80 + len} y2={1000} stroke={WHITE} strokeWidth={lw} opacity={0.3} />
			<line x1={80} y1={1000} x2={80} y2={1000 - len * 0.7} stroke={WHITE} strokeWidth={lw} opacity={0.3} />
			{/* BR */}
			<line x1={1840} y1={1000} x2={1840 - len} y2={1000} stroke={WHITE} strokeWidth={lw} opacity={0.3} />
			<line x1={1840} y1={1000} x2={1840} y2={1000 - len * 0.7} stroke={WHITE} strokeWidth={lw} opacity={0.3} />
		</svg>
	);
};

// ── Intro ──
const IntroScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const logoScale = spring({fps, frame, config: {damping: 14, stiffness: 80}});
	const lineW = interpolate(frame, [8, 36], [0, 180], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const subOp = interpolate(frame, [26, 46], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const subY = interpolate(frame, [26, 46], [20, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const dotOp = interpolate(frame, [0, 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const bracketProg = interpolate(frame, [5, 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

	return (
		<AbsoluteFill style={{background: BLACK}}>
			<Dots opacity={dotOp} />
			<Brackets progress={bracketProg} />
			<AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
				<div style={{transform: `scale(${logoScale})`, textAlign: 'center'}}>
					<div style={{
						fontSize: 110, fontWeight: 200, color: WHITE, letterSpacing: 28,
						fontFamily: '"Helvetica Neue", Arial, Helvetica, sans-serif',
						textTransform: 'uppercase',
					}}>
						Nothing
					</div>
					<div style={{
						width: lineW, height: 3, background: RED,
						margin: '18px auto 0',
					}} />
					<div style={{
						opacity: subOp, transform: `translateY(${subY}px)`,
						fontSize: 24, fontWeight: 300, color: GREY, letterSpacing: 10,
						textTransform: 'uppercase', marginTop: 28,
						fontFamily: '"Helvetica Neue", Arial, Helvetica, sans-serif',
					}}>
						New arrivals 2025
					</div>
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// ── Product card ──
const ProductScene: React.FC<{
	product: (typeof PRODUCTS)[number];
	index: number;
}> = ({product, index}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const isEven = index % 2 === 0;
	const dir = isEven ? 1 : -1;

	// Image entrance
	const imgSpring = spring({fps, frame, config: {damping: 16, stiffness: 55}});
	const imgX = interpolate(imgSpring, [0, 1], [dir * -160, 0]);
	const imgScale = interpolate(imgSpring, [0, 1], [0.85, 1]);

	// Floating bob
	const bob = Math.sin(frame * 0.055) * 10;

	// Text stagger
	const catOp = interpolate(frame, [12, 26], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const catX = interpolate(frame, [12, 26], [dir * -30, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const nameOp = interpolate(frame, [20, 36], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const nameY = interpolate(frame, [20, 36], [28, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const lineW = interpolate(frame, [26, 62], [0, 220], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
	const tagOp = interpolate(frame, [34, 50], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const priceScale = spring({fps, frame: Math.max(0, frame - 44), config: {damping: 12, stiffness: 100}});
	const priceOp = interpolate(frame, [44, 58], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

	// Exit fade
	const exitOp = interpolate(frame, [116, 136], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const exitY = interpolate(frame, [116, 136], [0, -20], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

	// Dot grid opacity
	const dotOp = interpolate(frame, [0, 15], [0, 0.35], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const bracketProg = interpolate(frame, [5, 35], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

	// Progress dots
	const progOp = interpolate(frame, [18, 32], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

	// Text/image sides alternate
	const imgLeft = isEven ? '4%' : 'auto';
	const imgRight = isEven ? 'auto' : '4%';
	const textLeft = isEven ? 'auto' : '6%';
	const textRight = isEven ? '6%' : 'auto';
	const textAlign: 'left' | 'right' = isEven ? 'right' : 'left';

	return (
		<AbsoluteFill style={{background: BLACK, opacity: exitOp, transform: `translateY(${exitY}px)`}}>
			<Dots opacity={dotOp} />
			<Brackets progress={bracketProg} />

			{/* Accent glow behind product */}
			<div style={{
				position: 'absolute',
				left: isEven ? '22%' : 'auto',
				right: isEven ? 'auto' : '22%',
				top: '50%',
				transform: 'translate(-50%, -50%)',
				width: 500, height: 500, borderRadius: '50%',
				background: `radial-gradient(circle, ${product.accent}15 0%, transparent 70%)`,
				opacity: imgSpring,
			}} />

			{/* Outer ring */}
			<div style={{
				position: 'absolute',
				left: isEven ? '22%' : 'auto',
				right: isEven ? 'auto' : '22%',
				top: '50%',
				transform: 'translate(-50%, -50%)',
				width: 480, height: 480, borderRadius: '50%',
				border: `1px solid ${BORDER}`,
				opacity: imgSpring * 0.6,
			}} />
			<div style={{
				position: 'absolute',
				left: isEven ? '22%' : 'auto',
				right: isEven ? 'auto' : '22%',
				top: '50%',
				transform: 'translate(-50%, -50%)',
				width: 360, height: 360, borderRadius: '50%',
				border: `1px solid #1a1a1a`,
				opacity: imgSpring * 0.5,
			}} />

			{/* Product image */}
			<div style={{
				position: 'absolute',
				left: imgLeft,
				right: imgRight,
				top: '50%',
				transform: `translate(${imgX}px, calc(-50% + ${bob}px)) scale(${imgScale})`,
				width: '44%',
				display: 'flex', justifyContent: 'center', alignItems: 'center',
			}}>
				<Img
					src={staticFile(product.image)}
					style={{
						maxWidth: '75%',
						maxHeight: 640,
						objectFit: 'contain',
						filter: 'drop-shadow(0 30px 80px rgba(0,0,0,0.9))',
					}}
				/>
			</div>

			{/* Text */}
			<div style={{
				position: 'absolute',
				left: textLeft,
				right: textRight,
				top: '50%',
				transform: 'translateY(-50%)',
				width: '38%',
				textAlign,
				display: 'flex',
				flexDirection: 'column',
				alignItems: textAlign === 'right' ? 'flex-end' : 'flex-start',
			}}>
				<div style={{
					opacity: catOp,
					transform: `translateX(${catX}px)`,
					fontSize: 14, fontWeight: 600, color: RED,
					letterSpacing: 7, textTransform: 'uppercase',
					fontFamily: '"Helvetica Neue", Arial, Helvetica, sans-serif',
					marginBottom: 14,
				}}>
					{product.category}
				</div>

				<div style={{
					opacity: nameOp, transform: `translateY(${nameY}px)`,
					fontSize: 68, fontWeight: 200, color: WHITE, lineHeight: 1.1,
					fontFamily: '"Helvetica Neue", Arial, Helvetica, sans-serif',
					marginBottom: 18,
				}}>
					{product.name}
				</div>

				{/* Red draw line */}
				<div style={{
					width: lineW, height: 2,
					background: `linear-gradient(${textAlign === 'right' ? '270deg' : '90deg'}, ${RED}, transparent)`,
					alignSelf: textAlign === 'right' ? 'flex-end' : 'flex-start',
					marginBottom: 18,
				}} />

				<div style={{
					opacity: tagOp,
					fontSize: 22, fontWeight: 300, color: GREY,
					fontFamily: '"Helvetica Neue", Arial, Helvetica, sans-serif',
					letterSpacing: 2, marginBottom: 28,
				}}>
					{product.tagline}
				</div>

				<div style={{
					opacity: priceOp, transform: `scale(${priceScale})`,
					fontSize: 44, fontWeight: 400, color: WHITE,
					fontFamily: '"Helvetica Neue", Arial, Helvetica, sans-serif',
					marginBottom: 24,
				}}>
					{product.price}
				</div>

				<div style={{
					opacity: priceOp,
					padding: '12px 36px', border: `1px solid ${WHITE}`,
					borderRadius: 30, fontSize: 14, color: WHITE, letterSpacing: 5,
					textTransform: 'uppercase',
					fontFamily: '"Helvetica Neue", Arial, Helvetica, sans-serif',
				}}>
					Shop Now
				</div>
			</div>

			{/* Progress indicator */}
			<div style={{
				position: 'absolute', bottom: 50, left: '50%',
				transform: 'translateX(-50%)',
				display: 'flex', gap: 10, alignItems: 'center',
				opacity: progOp,
			}}>
				{PRODUCTS.map((_, i) => (
					<div key={i} style={{
						width: i === index ? 30 : 8, height: 8, borderRadius: 4,
						background: i === index ? product.accent : '#222',
					}} />
				))}
			</div>
		</AbsoluteFill>
	);
};

// ── Outro ──
const OutroScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const scale = spring({fps, frame, config: {damping: 14, stiffness: 80}});
	const lineW = interpolate(frame, [8, 38], [0, 180], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const urlOp = interpolate(frame, [28, 48], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const urlY = interpolate(frame, [28, 48], [20, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const dotOp = interpolate(frame, [0, 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const bracketProg = interpolate(frame, [5, 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

	return (
		<AbsoluteFill style={{background: BLACK}}>
			<Dots opacity={dotOp} />
			<Brackets progress={bracketProg} />
			<AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
				<div style={{transform: `scale(${scale})`, textAlign: 'center'}}>
					<div style={{
						fontSize: 110, fontWeight: 200, color: WHITE, letterSpacing: 28,
						fontFamily: '"Helvetica Neue", Arial, Helvetica, sans-serif',
						textTransform: 'uppercase',
					}}>
						Nothing
					</div>
					<div style={{width: lineW, height: 3, background: RED, margin: '18px auto 0'}} />
					<div style={{
						opacity: urlOp, transform: `translateY(${urlY}px)`,
						fontSize: 22, fontWeight: 300, color: GREY, letterSpacing: 8,
						fontFamily: '"Helvetica Neue", Arial, Helvetica, sans-serif',
						marginTop: 28,
					}}>
						in.nothing.tech
					</div>
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// ── 30s reel = 900 frames ──
export const NothingReel: React.FC = () => {
	return (
		<AbsoluteFill>
			<Sequence from={0} durationInFrames={INTRO_END}>
				<IntroScene />
			</Sequence>
			{PRODUCTS.map((p, i) => (
				<Sequence key={i} from={INTRO_END + i * PROD_DUR} durationInFrames={PROD_DUR}>
					<ProductScene product={p} index={i} />
				</Sequence>
			))}
			<Sequence from={OUTRO_START} durationInFrames={900 - OUTRO_START}>
				<OutroScene />
			</Sequence>
		</AbsoluteFill>
	);
};

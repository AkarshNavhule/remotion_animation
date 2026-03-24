import React from 'react';
import {
	AbsoluteFill,
	useCurrentFrame,
	useVideoConfig,
	interpolate,
	spring,
	Easing,
	Sequence,
} from 'remotion';

// ── Data ──
const TOTAL_VIEWS = 64962;
const FOLLOWERS_PCT = 13.2;
const NON_FOLLOWERS_PCT = 86.8;
const ACCOUNTS_REACHED = 54379;
const REELS_PCT = 98.1;
const STORIES_PCT = 1.8;
const POSTS_PCT = 0.1;

// ── Palette ──
const BG_DARK = '#0d0d14';
const PURPLE = '#9b5de5';
const PINK = '#f72585';
const TEAL = '#4cc9f0';
const WHITE = '#ffffff';
const GREY = '#94a3b8';
const BORDER = '#1e1e30';

function fmt(n: number) {
	return Math.floor(n).toLocaleString('en-US');
}

// ── Glowing circle SVG ──
const GlowRing: React.FC<{progress: number; size: number}> = ({
	progress,
	size,
}) => {
	const stroke = 14;
	const r = (size - stroke) / 2;
	const circ = 2 * Math.PI * r;
	const offset = circ - progress * circ;
	return (
		<svg
			width={size}
			height={size}
			style={{transform: 'rotate(-90deg)', filter: `drop-shadow(0 0 18px ${PURPLE})`}}
		>
			<defs>
				<linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="0%">
					<stop offset="0%" stopColor={PURPLE} />
					<stop offset="100%" stopColor={PINK} />
				</linearGradient>
			</defs>
			<circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#1e1e30" strokeWidth={stroke} />
			<circle
				cx={size / 2} cy={size / 2} r={r}
				fill="none" stroke="url(#g1)" strokeWidth={stroke}
				strokeDasharray={circ} strokeDashoffset={offset}
				strokeLinecap="round"
			/>
		</svg>
	);
};

// ── Animated horizontal bar ──
const Bar: React.FC<{pct: number; color: string}> = ({pct, color}) => (
	<div style={{width: '100%', height: 8, background: '#1e1e30', borderRadius: 4, overflow: 'hidden'}}>
		<div style={{width: `${pct}%`, height: '100%', background: color, borderRadius: 4}} />
	</div>
);

// ── Hook: Big number slam ──
const HookScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const scale = spring({fps, frame, config: {damping: 10, stiffness: 120, mass: 0.6}});
	const opacity = interpolate(frame, [0, 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const subOpacity = interpolate(frame, [12, 24], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const subY = interpolate(frame, [12, 24], [20, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

	return (
		<AbsoluteFill style={{background: BG_DARK, justifyContent: 'center', alignItems: 'center'}}>
			{/* Radial glow bg */}
			<div style={{
				position: 'absolute', width: 600, height: 600, borderRadius: '50%',
				background: `radial-gradient(circle, ${PURPLE}22 0%, transparent 70%)`,
			}} />
			<div style={{opacity, transform: `scale(${scale})`, textAlign: 'center'}}>
				<div style={{
					fontSize: 130, fontFamily: '"Helvetica Neue", Arial, sans-serif',
					fontWeight: 700, color: WHITE, lineHeight: 1,
					textShadow: `0 0 60px ${PURPLE}`,
				}}>
					64,962
				</div>
				<div style={{
					fontSize: 32, fontFamily: '"Helvetica Neue", Arial, sans-serif',
					fontWeight: 300, color: GREY, letterSpacing: 6, textTransform: 'uppercase',
					marginTop: 12,
				}}>
					Views
				</div>
			</div>
			<div style={{
				position: 'absolute', bottom: 80,
				opacity: subOpacity, transform: `translateY(${subY}px)`,
				fontSize: 22, fontFamily: '"Helvetica Neue", Arial, sans-serif',
				color: GREY, letterSpacing: 3, textTransform: 'uppercase',
			}}>
				Last 30 days · Feb 19 – Mar 20
			</div>
		</AbsoluteFill>
	);
};

// ── Circle + counter grow ──
const CircleScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const ringProg = interpolate(frame, [0, 60], [0, 1], {
		extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
		easing: Easing.out(Easing.cubic),
	});
	const count = Math.floor(interpolate(frame, [0, 60], [0, TOTAL_VIEWS], {
		extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
		easing: Easing.out(Easing.cubic),
	}));

	const ringScale = spring({fps, frame, config: {damping: 14, stiffness: 70}});

	// Follower stats slide in
	const f1Op = interpolate(frame, [30, 48], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const f1Y = interpolate(frame, [30, 48], [24, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const f2Op = interpolate(frame, [38, 56], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const f2Y = interpolate(frame, [38, 56], [24, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const fPct1 = interpolate(frame, [35, 65], [0, FOLLOWERS_PCT], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const fPct2 = interpolate(frame, [42, 72], [0, NON_FOLLOWERS_PCT], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

	return (
		<AbsoluteFill style={{background: BG_DARK, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 100, padding: '0 100px'}}>
			{/* Ring */}
			<div style={{position: 'relative', transform: `scale(${ringScale})`, filter: 'drop-shadow(0 0 30px #9b5de555)'}}>
				<GlowRing progress={ringProg} size={380} />
				<div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
					<span style={{fontSize: 16, color: GREY, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 8}}>Views</span>
					<span style={{fontSize: 60, fontWeight: 700, color: WHITE, fontFamily: '"Helvetica Neue", Arial, sans-serif'}}>{fmt(count)}</span>
				</div>
			</div>

			{/* Stats */}
			<div style={{display: 'flex', flexDirection: 'column', gap: 32, minWidth: 400}}>
				<div style={{opacity: f1Op, transform: `translateY(${f1Y}px)`}}>
					<div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 10}}>
						<span style={{display: 'flex', alignItems: 'center', gap: 10, fontSize: 26, color: WHITE, fontFamily: '"Helvetica Neue", Arial, sans-serif'}}>
							<span style={{width: 12, height: 12, borderRadius: '50%', background: PURPLE, display: 'inline-block'}} />
							Followers
						</span>
						<span style={{fontSize: 26, fontWeight: 700, color: WHITE, fontFamily: '"Helvetica Neue", Arial, sans-serif'}}>{fPct1.toFixed(1)}%</span>
					</div>
					<Bar pct={fPct1} color={PURPLE} />
				</div>
				<div style={{opacity: f2Op, transform: `translateY(${f2Y}px)`}}>
					<div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 10}}>
						<span style={{display: 'flex', alignItems: 'center', gap: 10, fontSize: 26, color: WHITE, fontFamily: '"Helvetica Neue", Arial, sans-serif'}}>
							<span style={{width: 12, height: 12, borderRadius: '50%', background: PINK, display: 'inline-block'}} />
							Non-followers
						</span>
						<span style={{fontSize: 26, fontWeight: 700, color: WHITE, fontFamily: '"Helvetica Neue", Arial, sans-serif'}}>{fPct2.toFixed(1)}%</span>
					</div>
					<Bar pct={fPct2} color={PINK} />
				</div>
			</div>
		</AbsoluteFill>
	);
};

// ── Content type bars ──
const ContentScene: React.FC = () => {
	const frame = useCurrentFrame();
	useVideoConfig();

	const titleOp = interpolate(frame, [0, 18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const titleY = interpolate(frame, [0, 18], [30, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

	const reachedOp = interpolate(frame, [10, 28], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const reached = Math.floor(interpolate(frame, [12, 50], [0, ACCOUNTS_REACHED], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}));

	const r1Op = interpolate(frame, [18, 36], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const r1Y = interpolate(frame, [18, 36], [30, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const r2Op = interpolate(frame, [28, 46], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const r2Y = interpolate(frame, [28, 46], [30, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const r3Op = interpolate(frame, [38, 56], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const r3Y = interpolate(frame, [38, 56], [30, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

	const reelsBar = interpolate(frame, [22, 65], [0, REELS_PCT], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
	const storiesBar = interpolate(frame, [32, 65], [0, STORIES_PCT], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const postsBar = interpolate(frame, [42, 65], [0, POSTS_PCT], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

	const rows = [
		{label: 'Reels', pct: reelsBar, real: REELS_PCT, color: '#ef4444', op: r1Op, y: r1Y},
		{label: 'Stories', pct: storiesBar, real: STORIES_PCT, color: PINK, op: r2Op, y: r2Y},
		{label: 'Posts', pct: postsBar, real: POSTS_PCT, color: TEAL, op: r3Op, y: r3Y},
	];

	return (
		<AbsoluteFill style={{background: BG_DARK, justifyContent: 'center', alignItems: 'center'}}>
			<div style={{width: 900}}>
				{/* Header */}
				<div style={{opacity: titleOp, transform: `translateY(${titleY}px)`, marginBottom: 50}}>
					<div style={{fontSize: 48, fontFamily: '"Helvetica Neue", Arial, sans-serif', fontWeight: 700, color: WHITE}}>
						By content type
					</div>
					<div style={{
						opacity: reachedOp,
						display: 'flex', justifyContent: 'space-between', alignItems: 'center',
						marginTop: 16, padding: '14px 0', borderTop: `1px solid ${BORDER}`,
					}}>
						<span style={{fontSize: 22, color: GREY, fontFamily: '"Helvetica Neue", Arial, sans-serif'}}>Accounts reached</span>
						<span style={{fontSize: 30, fontWeight: 700, color: WHITE, fontFamily: '"Helvetica Neue", Arial, sans-serif'}}>{fmt(reached)}</span>
					</div>
				</div>

				{/* Bars */}
				{rows.map((row) => (
					<div key={row.label} style={{opacity: row.op, transform: `translateY(${row.y}px)`, marginBottom: 36}}>
						<div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 12}}>
							<span style={{fontSize: 28, color: WHITE, fontFamily: '"Helvetica Neue", Arial, sans-serif', fontWeight: 400}}>{row.label}</span>
							<span style={{fontSize: 28, fontWeight: 700, color: row.color, fontFamily: '"Helvetica Neue", Arial, sans-serif'}}>{row.pct.toFixed(1)}%</span>
						</div>
						<Bar pct={row.pct} color={row.color} />
					</div>
				))}
			</div>
		</AbsoluteFill>
	);
};

// ── CTA Outro ──
const CTAScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const scale = spring({fps, frame, config: {damping: 12, stiffness: 80}});
	const sub1Op = interpolate(frame, [18, 32], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const sub1Y = interpolate(frame, [18, 32], [20, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const sub2Op = interpolate(frame, [28, 42], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

	return (
		<AbsoluteFill style={{background: BG_DARK, justifyContent: 'center', alignItems: 'center'}}>
			<div style={{
				position: 'absolute', width: 700, height: 700, borderRadius: '50%',
				background: `radial-gradient(circle, ${PURPLE}18 0%, transparent 70%)`,
			}} />
			<div style={{textAlign: 'center', transform: `scale(${scale})`}}>
				<div style={{
					fontSize: 80, fontWeight: 700, color: WHITE,
					fontFamily: '"Helvetica Neue", Arial, sans-serif',
					lineHeight: 1,
				}}>
					Grow your reach
				</div>
				<div style={{
					fontSize: 80, fontWeight: 700,
					background: `linear-gradient(90deg, ${PURPLE}, ${PINK})`,
					WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
					fontFamily: '"Helvetica Neue", Arial, sans-serif',
					lineHeight: 1, marginBottom: 24,
				}}>
					with Reels.
				</div>
				<div style={{
					opacity: sub1Op, transform: `translateY(${sub1Y}px)`,
					fontSize: 24, color: GREY, letterSpacing: 4, textTransform: 'uppercase',
					fontFamily: '"Helvetica Neue", Arial, sans-serif',
				}}>
					98.1% of views came from Reels
				</div>
				<div style={{
					opacity: sub2Op, marginTop: 40,
					display: 'inline-block', padding: '14px 48px',
					border: `1px solid ${PURPLE}`, borderRadius: 40,
					fontSize: 20, color: PURPLE, letterSpacing: 4, textTransform: 'uppercase',
					fontFamily: '"Helvetica Neue", Arial, sans-serif',
				}}>
					Start creating today
				</div>
			</div>
		</AbsoluteFill>
	);
};

// ── Root: 30s = 900 frames ──
export const InstaReel: React.FC = () => {
	// Hook: 0–60 (2s)
	// Circle: 60–240 (6s)
	// Content: 240–480 (8s)  — padded to let bars breathe
	// CTA: 480–600 (4s) — we finish at 600 for 20s … let's rescale
	// Total budget 900f:
	// Hook 0-90 (3s), Circle 90-330 (8s), Content 330-630 (10s), CTA 630-900 (9s)
	return (
		<AbsoluteFill>
			<Sequence from={0} durationInFrames={90}><HookScene /></Sequence>
			<Sequence from={90} durationInFrames={240}><CircleScene /></Sequence>
			<Sequence from={330} durationInFrames={300}><ContentScene /></Sequence>
			<Sequence from={630} durationInFrames={270}><CTAScene /></Sequence>
		</AbsoluteFill>
	);
};

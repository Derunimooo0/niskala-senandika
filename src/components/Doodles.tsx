import type { SVGProps } from "react";

const ink = "#34302a";
const sage = "#c4d2b1";
const mint = "#e8f1de";
const blush = "#faebec";
const apricot = "#fae5d0";
const tangerine = "#f0a040";
const paper = "#fff8f5";

type Props = SVGProps<SVGSVGElement>;

export function ScribbleUnderline(props: Props) {
  return (
    <svg viewBox="0 0 260 18" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 12C48 4 92 15 136 8C177 2 215 13 255 6"
        stroke={tangerine}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M18 16C70 11 128 17 196 12"
        stroke={ink}
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.4"
      />
    </svg>
  );
}

export function StarBurst(props: Props) {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" {...props}>
      <path
        d="M40 4L45 29L69 18L53 38L76 45L52 51L62 72L42 57L28 76L29 52L6 55L26 40L8 24L33 30L40 4Z"
        fill={tangerine}
        stroke={ink}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="40" cy="40" r="5" fill={paper} stroke={ink} strokeWidth="1.6" />
    </svg>
  );
}

export function BotanicalSprig(props: Props) {
  return (
    <svg viewBox="0 0 140 180" fill="none" aria-hidden="true" {...props}>
      <path
        d="M70 174C66 140 72 106 82 68C87 48 92 28 95 10"
        stroke={ink}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M74 138C50 136 34 121 28 100C50 98 68 110 74 138Z" fill={sage} stroke={ink} strokeWidth="1.8" />
      <path d="M78 112C103 110 119 94 123 74C101 72 84 86 78 112Z" fill={mint} stroke={ink} strokeWidth="1.8" />
      <path d="M82 84C59 82 45 67 41 48C62 46 78 59 82 84Z" fill={blush} stroke={ink} strokeWidth="1.8" />
      <path d="M90 56C111 54 124 41 127 23C108 22 94 34 90 56Z" fill={apricot} stroke={ink} strokeWidth="1.8" />
      <circle cx="95" cy="12" r="7" fill={tangerine} stroke={ink} strokeWidth="1.8" />
      <path d="M74 138L40 110M78 112L112 84M82 84L51 58M90 56L117 33" stroke={ink} strokeWidth="1" opacity="0.45" />
    </svg>
  );
}

/** A friendly little paper bird holding a pencil — a wink at the reference's whimsy. */
export function WhimsicalBird(props: Props) {
  return (
    <svg viewBox="0 0 150 150" fill="none" aria-hidden="true" {...props}>
      <ellipse cx="74" cy="86" rx="46" ry="38" fill={paper} stroke={ink} strokeWidth="2.2" />
      <path d="M38 82C20 78 12 64 18 56C30 54 42 62 46 74" fill={apricot} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="101" cy="62" r="27" fill={paper} stroke={ink} strokeWidth="2.2" />
      <path d="M124 58L145 63L124 70Z" fill={tangerine} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="107" cy="57" r="3.2" fill={ink} />
      <path d="M96 84C88 98 74 100 66 94" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M56 120L48 138M80 122L80 140" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M60 138L42 140M60 138L54 144M80 140L70 144M80 140L92 144" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      <path d="M50 78C62 66 78 66 88 76" stroke={sage} strokeWidth="8" strokeLinecap="round" />
      <path d="M62 98L118 42" stroke={tangerine} strokeWidth="4" strokeLinecap="round" />
      <path d="M118 42L124 36L120 47Z" fill={ink} />
      <path d="M31 92C22 93 16 98 14 104" stroke={ink} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="88" cy="49" r="4" fill={blush} stroke={ink} strokeWidth="1.2" />
    </svg>
  );
}

/** Editorial sketch: a person at a desk with a sketchbook and a cup of coffee. */
export function PortraitSketch(props: Props) {
  return (
    <svg viewBox="0 0 360 440" fill="none" aria-hidden="true" {...props}>
      {/* soft backdrop blobs */}
      <circle cx="185" cy="185" r="132" fill={mint} />
      <path d="M28 350C78 320 128 330 170 360C210 390 270 390 334 356V440H28Z" fill={apricot} />
      {/* window frame */}
      <rect x="40" y="46" width="104" height="128" rx="10" fill={paper} stroke={ink} strokeWidth="2" />
      <path d="M92 46V174M40 110H144" stroke={ink} strokeWidth="1.5" />
      <circle cx="122" cy="76" r="10" fill={tangerine} stroke={ink} strokeWidth="1.5" />
      {/* plant on sill */}
      <path d="M62 172V152H86V172" fill={blush} stroke={ink} strokeWidth="1.6" />
      <path d="M74 152C74 136 66 128 58 124M74 152C76 134 86 126 94 126" stroke={ink} strokeWidth="1.6" strokeLinecap="round" />
      <ellipse cx="57" cy="123" rx="7" ry="4" transform="rotate(-25 57 123)" fill={sage} stroke={ink} strokeWidth="1.4" />
      <ellipse cx="95" cy="125" rx="7" ry="4" transform="rotate(25 95 125)" fill={sage} stroke={ink} strokeWidth="1.4" />
      {/* figure torso */}
      <path d="M122 330C116 264 130 226 184 222C238 218 254 260 246 330Z" fill={sage} stroke={ink} strokeWidth="2.2" />
      <path d="M164 224L184 258L206 224" fill={paper} stroke={ink} strokeWidth="1.8" />
      {/* neck + head */}
      <rect x="174" y="196" width="22" height="32" rx="9" fill={apricot} stroke={ink} strokeWidth="1.8" />
      <ellipse cx="185" cy="162" rx="44" ry="50" fill={apricot} stroke={ink} strokeWidth="2.2" />
      {/* hair */}
      <path d="M141 162C138 126 158 104 188 106C220 108 235 132 229 166C224 146 214 137 198 138C180 140 166 148 152 142C146 148 143 156 141 162Z" fill={ink} />
      <path d="M141 152C130 166 130 194 140 212C142 198 146 186 146 174" fill={ink} />
      <path d="M229 150C240 166 240 192 230 208C228 194 224 182 224 170" fill={ink} />
      {/* face */}
      <path d="M167 164C170 162 174 162 177 164" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      <path d="M196 164C199 162 203 162 206 164" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      <path d="M182 185C187 190 194 189 198 184" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      <circle cx="158" cy="177" r="6" fill={blush} />
      <circle cx="214" cy="177" r="6" fill={blush} />
      {/* desk */}
      <path d="M22 330H338" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M36 330V420M324 330V420" stroke={ink} strokeWidth="2.2" />
      {/* open sketchbook */}
      <path d="M116 330L172 312L230 330L172 348Z" fill={paper} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M172 312V348" stroke={ink} strokeWidth="1.6" />
      <path d="M138 329C148 323 158 322 166 324M182 325C194 321 206 323 216 329" stroke={ink} strokeWidth="1.3" opacity="0.6" />
      {/* pencil in hand */}
      <path d="M232 296L268 256" stroke={tangerine} strokeWidth="6" strokeLinecap="round" />
      <path d="M268 256L275 248L271 261Z" fill={ink} />
      <path d="M222 290C230 284 240 286 244 294C238 302 226 300 222 290Z" fill={apricot} stroke={ink} strokeWidth="1.8" />
      {/* coffee mug */}
      <path d="M266 296H304V328C304 336 298 342 290 342H280C272 342 266 336 266 328Z" fill={blush} stroke={ink} strokeWidth="2" />
      <path d="M304 304C316 302 320 318 306 322" stroke={ink} strokeWidth="2" />
      <path d="M278 288C276 280 284 278 282 270M292 288C290 280 298 278 296 270" stroke={ink} strokeWidth="1.4" strokeLinecap="round" opacity="0.6" />
      {/* floating sparks */}
      <path d="M272 120L277 134L291 139L277 144L272 158L267 144L253 139L267 134Z" fill={tangerine} stroke={ink} strokeWidth="1.4" />
      <circle cx="82" cy="240" r="4" fill={tangerine} />
      <circle cx="300" cy="196" r="3" fill={ink} opacity="0.5" />
    </svg>
  );
}

export function FinanceChartDoodle({ animated = false }: { animated?: boolean }) {
  const bars = [
    { x: 26, h: 52, fill: sage },
    { x: 82, h: 76, fill: mint },
    { x: 138, h: 64, fill: apricot },
    { x: 194, h: 104, fill: blush },
    { x: 250, h: 126, fill: sage },
  ];
  return (
    <svg viewBox="0 0 330 180" fill="none" aria-hidden="true">
      <path d="M14 152H316" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      <path d="M14 152V18" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      {bars.map((bar, i) => (
        <g key={bar.x}>
          <AnimatedBar
            x={bar.x}
            y={152 - bar.h}
            width={36}
            height={bar.h}
            fill={bar.fill}
            delay={animated ? i * 0.11 : 0}
          />
          <rect
            x={bar.x}
            y={152 - bar.h}
            width={36}
            height={bar.h}
            rx="6"
            stroke={ink}
            strokeWidth="1.8"
          />
        </g>
      ))}
      <path
        d="M44 92C96 82 118 66 156 74C196 82 226 42 268 24"
        stroke={tangerine}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="1 0"
      />
      <circle cx="268" cy="24" r="6" fill={tangerine} stroke={ink} strokeWidth="1.6" />
      {/* flower blooming on the tallest bar */}
      <path d="M268 26V8" stroke={ink} strokeWidth="1.4" />
      <circle cx="262" cy="9" r="4" fill={blush} stroke={ink} strokeWidth="1" />
      <circle cx="274" cy="9" r="4" fill={blush} stroke={ink} strokeWidth="1" />
      <circle cx="268" cy="4" r="4" fill={blush} stroke={ink} strokeWidth="1" />
    </svg>
  );
}

/** Small helper that springs each bar up when `animated` is true. */
function AnimatedBar({
  x,
  y,
  width,
  height,
  fill,
  delay,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  fill: string;
  delay: number;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx="6"
      fill={fill}
      className={delay ? "chart-bar-pop" : undefined}
      style={delay ? { animationDelay: `${delay}s` } : undefined}
    />
  );
}

export function QuillDoodle(props: Props) {
  return (
    <svg viewBox="0 0 200 150" fill="none" aria-hidden="true" {...props}>
      <path d="M22 128C60 110 96 116 134 96C154 86 168 70 178 48" stroke={ink} strokeWidth="2" strokeDasharray="4 6" />
      <path d="M74 118C92 86 118 50 166 24C168 62 146 98 104 118Z" fill={blush} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M76 120L166 24" stroke={ink} strokeWidth="2" />
      <path d="M96 96C112 82 128 68 146 54M110 106C126 94 142 78 156 64" stroke={ink} strokeWidth="1.1" opacity="0.5" />
      <circle cx="52" cy="42" r="16" fill={apricot} stroke={ink} strokeWidth="1.8" />
      <path d="M52 26V58M36 42H68" stroke={ink} strokeWidth="1.2" opacity="0.45" />
      <circle cx="34" cy="96" r="5" fill={tangerine} stroke={ink} strokeWidth="1.3" />
      <circle cx="176" cy="112" r="4" fill={sage} stroke={ink} strokeWidth="1.3" />
    </svg>
  );
}

export function EnvelopeDoodle(props: Props) {
  return (
    <svg viewBox="0 0 260 200" fill="none" aria-hidden="true" {...props}>
      <rect x="22" y="44" width="216" height="138" rx="12" fill={paper} stroke={ink} strokeWidth="2.2" />
      <path d="M24 50L130 128L236 50" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M24 180L96 116M236 180L164 116" stroke={ink} strokeWidth="1.8" />
      <circle cx="130" cy="126" r="20" fill={tangerine} stroke={ink} strokeWidth="2" />
      <path d="M122 126L128 132L139 119" stroke={ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M46 24L50 34L60 38L50 42L46 52L42 42L32 38L42 34Z" fill={tangerine} stroke={ink} strokeWidth="1.3" />
      <path d="M218 14L221 23L230 26L221 29L218 38L215 29L206 26L215 23Z" fill={sage} stroke={ink} strokeWidth="1.3" />
    </svg>
  );
}

/* -------------------------------------------------------------------------
   Six bespoke illustrations for the Illustration Shelf
   ------------------------------------------------------------------------- */

export type ArtVariant =
  | "tumbuh"
  | "langkah"
  | "kopi"
  | "angin"
  | "neraca"
  | "kertas";

export function ShelfArt({ variant }: { variant: ArtVariant }) {
  switch (variant) {
    case "tumbuh":
      return (
        <svg viewBox="0 0 320 320" fill="none" aria-hidden="true">
          <rect width="320" height="320" fill={mint} />
          <circle cx="160" cy="150" r="104" fill={paper} />
          <path d="M116 236H204L194 296H126Z" fill={apricot} stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M112 232H208" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M160 232C158 196 162 152 168 106" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M160 200C134 198 116 180 112 156C136 154 156 170 160 200Z" fill={sage} stroke={ink} strokeWidth="2" />
          <path d="M164 168C190 166 208 148 212 124C188 122 168 138 164 168Z" fill={blush} stroke={ink} strokeWidth="2" />
          <path d="M166 130C146 126 136 110 138 90C158 94 168 108 166 130Z" fill={sage} stroke={ink} strokeWidth="2" />
          <circle cx="168" cy="102" r="11" fill={tangerine} stroke={ink} strokeWidth="2" />
          <path d="M52 248H100M220 262H272" stroke={ink} strokeWidth="1.8" strokeLinecap="round" opacity="0.45" />
          <circle cx="64" cy="72" r="5" fill={tangerine} stroke={ink} strokeWidth="1.4" />
          <circle cx="262" cy="76" r="3.5" fill={ink} opacity="0.5" />
        </svg>
      );
    case "langkah":
      return (
        <svg viewBox="0 0 320 320" fill="none" aria-hidden="true">
          <rect width="320" height="320" fill={apricot} />
          <circle cx="242" cy="82" r="38" fill={tangerine} stroke={ink} strokeWidth="2" />
          <path d="M0 232C72 206 128 246 196 222C242 206 278 212 320 226V320H0Z" fill={sage} stroke={ink} strokeWidth="2" />
          <path d="M0 272C86 252 168 286 320 262V320H0Z" fill={mint} stroke={ink} strokeWidth="1.8" />
          {/* little bird walking */}
          <ellipse cx="142" cy="186" rx="34" ry="27" fill={paper} stroke={ink} strokeWidth="2.2" />
          <circle cx="172" cy="160" r="19" fill={paper} stroke={ink} strokeWidth="2.2" />
          <path d="M190 158L208 162L190 168Z" fill={tangerine} stroke={ink} strokeWidth="1.8" />
          <circle cx="177" cy="156" r="2.5" fill={ink} />
          <path d="M132 212L126 230M152 212L156 230" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M118 180C104 174 98 162 102 152C114 152 124 164 126 174" fill={blush} stroke={ink} strokeWidth="1.8" />
          {/* dotted path */}
          <path d="M40 258C90 248 116 268 166 256" stroke={ink} strokeWidth="1.8" strokeDasharray="3 8" opacity="0.6" />
          <path d="M56 96L62 110L76 116L62 122L56 136L50 122L36 116L50 110Z" fill={paper} stroke={ink} strokeWidth="1.5" />
        </svg>
      );
    case "kopi":
      return (
        <svg viewBox="0 0 320 320" fill="none" aria-hidden="true">
          <rect width="320" height="320" fill={blush} />
          <path d="M46 46H274V274H46Z" stroke={ink} strokeWidth="1.4" strokeDasharray="5 6" opacity="0.55" />
          <path d="M104 168H224V246C224 264 210 276 192 276H136C118 276 104 264 104 246Z" fill={paper} stroke={ink} strokeWidth="2.4" />
          <path d="M224 186C246 184 252 212 226 218" stroke={ink} strokeWidth="2.4" />
          <ellipse cx="164" cy="168" rx="60" ry="14" fill={apricot} stroke={ink} strokeWidth="2" />
          <path d="M140 142C136 126 146 118 142 102M166 142C162 126 172 118 168 102M192 142C188 126 198 118 194 102" stroke={ink} strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
          {/* ledger lines on the cup */}
          <path d="M124 208H204M124 224H190M124 240H172" stroke={sage} strokeWidth="5" strokeLinecap="round" />
          <path d="M124 208H204M124 224H190M124 240H172" stroke={ink} strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
          <circle cx="76" cy="86" r="9" fill={tangerine} stroke={ink} strokeWidth="1.6" />
          <circle cx="250" cy="94" r="5" fill={sage} stroke={ink} strokeWidth="1.4" />
        </svg>
      );
    case "angin":
      return (
        <svg viewBox="0 0 320 320" fill="none" aria-hidden="true">
          <rect width="320" height="320" fill={mint} />
          <path d="M0 214C58 182 104 196 160 170C216 144 268 156 320 134V320H0Z" fill={sage} stroke={ink} strokeWidth="2" />
          <path d="M0 254C74 226 130 244 192 218C244 196 286 206 320 192V320H0Z" fill={apricot} stroke={ink} strokeWidth="2" />
          {/* kite */}
          <path d="M198 42L236 84L198 126L160 84Z" fill={blush} stroke={ink} strokeWidth="2.2" />
          <path d="M198 42V126M160 84H236" stroke={ink} strokeWidth="1.4" />
          <path d="M198 126C188 154 208 172 194 202C184 222 198 232 190 248" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M190 248L182 238M190 248L200 240" stroke={tangerine} strokeWidth="2" strokeLinecap="round" />
          {/* wind curls */}
          <path d="M34 88C62 72 96 82 96 100C96 112 82 118 74 110" stroke={ink} strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
          <path d="M44 124C70 114 94 122 92 136" stroke={ink} strokeWidth="1.6" strokeLinecap="round" opacity="0.5" />
          <circle cx="92" cy="180" r="6" fill={tangerine} stroke={ink} strokeWidth="1.4" />
        </svg>
      );
    case "neraca":
      return (
        <svg viewBox="0 0 320 320" fill="none" aria-hidden="true">
          <rect width="320" height="320" fill={paper} />
          <circle cx="160" cy="160" r="118" fill={apricot} />
          <path d="M160 62V264M110 264H210" stroke={ink} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M66 112H254" stroke={ink} strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="160" cy="112" r="9" fill={tangerine} stroke={ink} strokeWidth="2" />
          <path d="M66 112L48 168H84Z" fill={blush} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
          <path d="M254 112L236 168H272Z" fill={sage} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
          {/* flower in left pan */}
          <path d="M66 168V132" stroke={ink} strokeWidth="1.8" />
          <circle cx="66" cy="124" r="8" fill={tangerine} stroke={ink} strokeWidth="1.5" />
          <circle cx="54" cy="130" r="7" fill={blush} stroke={ink} strokeWidth="1.5" />
          <circle cx="78" cy="130" r="7" fill={blush} stroke={ink} strokeWidth="1.5" />
          {/* stack of coins in right pan */}
          <ellipse cx="254" cy="160" rx="13" ry="5" fill={mint} stroke={ink} strokeWidth="1.5" />
          <ellipse cx="254" cy="152" rx="13" ry="5" fill={mint} stroke={ink} strokeWidth="1.5" />
          <ellipse cx="254" cy="144" rx="13" ry="5" fill={mint} stroke={ink} strokeWidth="1.5" />
          <path d="M126 284H194" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M40 52L44 62L54 66L44 70L40 80L36 70L26 66L36 62Z" fill={tangerine} stroke={ink} strokeWidth="1.3" />
        </svg>
      );
    case "kertas":
    default:
      return (
        <svg viewBox="0 0 320 320" fill="none" aria-hidden="true">
          <rect width="320" height="320" fill={sage} />
          <circle cx="160" cy="150" r="108" fill={paper} />
          {/* stacked paper towers */}
          <path d="M78 244L118 208L158 244Z" fill={blush} stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M118 208L158 244L198 208Z" fill={apricot} stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M158 244L198 208L238 244Z" fill={mint} stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M98 196L138 160L178 196Z" fill={apricot} stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M138 160L178 196L218 160Z" fill={blush} stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M118 148L158 112L198 148Z" fill={paper} stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M158 112V74" stroke={ink} strokeWidth="2" strokeLinecap="round" />
          <path d="M158 74L192 84L158 96Z" fill={tangerine} stroke={ink} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M44 268H276" stroke={ink} strokeWidth="2" strokeDasharray="5 6" opacity="0.6" />
          <circle cx="60" cy="84" r="6" fill={tangerine} stroke={ink} strokeWidth="1.4" />
          <circle cx="262" cy="106" r="4" fill={ink} opacity="0.5" />
        </svg>
      );
  }
}

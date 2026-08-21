import React from "react";

export function AIMathBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      {/* High-detail AI / ML / Math formulas SVG overlay */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.20] mix-blend-screen"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="blueGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#818cf8" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0.7" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Neural Network Nodes & Synapses - Top Left */}
        <g stroke="url(#blueGlow)" strokeWidth="0.8" opacity="0.7" fill="none">
          <circle cx="220" cy="180" r="14" />
          <circle cx="220" cy="260" r="14" />
          <circle cx="220" cy="340" r="14" />
          <circle cx="340" cy="220" r="14" />
          <circle cx="340" cy="300" r="14" />
          <circle cx="460" cy="260" r="14" />

          <line x1="234" y1="180" x2="326" y2="220" />
          <line x1="234" y1="180" x2="326" y2="300" />
          <line x1="234" y1="260" x2="326" y2="220" />
          <line x1="234" y1="260" x2="326" y2="300" />
          <line x1="234" y1="340" x2="326" y2="220" />
          <line x1="234" y1="340" x2="326" y2="300" />
          <line x1="354" y1="220" x2="446" y2="260" />
          <line x1="354" y1="300" x2="446" y2="260" />
          
          <text x="214" y="184" fill="#93c5fd" fontSize="10" fontFamily="monospace">x₁</text>
          <text x="214" y="264" fill="#93c5fd" fontSize="10" fontFamily="monospace">x₂</text>
          <text x="214" y="344" fill="#93c5fd" fontSize="10" fontFamily="monospace">x₃</text>
          <text x="333" y="224" fill="#c7d2fe" fontSize="10" fontFamily="monospace">h₁</text>
          <text x="333" y="304" fill="#c7d2fe" fontSize="10" fontFamily="monospace">h₂</text>
          <text x="453" y="264" fill="#38bdf8" fontSize="10" fontFamily="monospace">ŷ</text>
        </g>

        {/* Transformer Attention Formula - Top Right */}
        <g fill="#93c5fd" fontFamily="serif" fontSize="18" opacity="0.85">
          <text x="1320" y="190" fontStyle="italic">
            Attention(Q, K, V) = softmax(
          </text>
          <text x="1565" y="175" fontStyle="italic" fontSize="16">
            Q K<tspan dy="-6" fontSize="12">T</tspan>
          </text>
          <line x1="1560" y1="184" x2="1615" y2="184" stroke="#93c5fd" strokeWidth="1" />
          <text x="1570" y="202" fontStyle="italic" fontSize="16">
            √d<tspan dy="3" fontSize="11">k</tspan>
          </text>
          <text x="1625" y="190" fontStyle="italic">
            ) V
          </text>
        </g>

        {/* Calculus & Gradient Descent - Mid Right */}
        <g fill="#cbd5e1" fontFamily="serif" fontSize="16" opacity="0.8">
          <text x="1420" y="380" fontStyle="italic">
            θ<tspan dy="3" fontSize="11">t+1</tspan><tspan dy="-3"> = θ</tspan><tspan dy="3" fontSize="11">t</tspan><tspan dy="-3"> − η ∇</tspan><tspan dy="3" fontSize="11">θ</tspan><tspan dy="-3"> L(θ</tspan><tspan dy="3" fontSize="11">t</tspan><tspan dy="-3">)</tspan>
          </text>
          <text x="1360" y="470" fontStyle="italic" fontSize="20">
            ∫<tspan dy="6" fontSize="12">0</tspan><tspan dy="-16" fontSize="12">∞</tspan><tspan dy="10"> x e</tspan><tspan dy="-8" fontSize="11">−ax²</tspan><tspan dy="8"> dx = </tspan><tspan fontSize="18">1 / 2a</tspan>
          </text>
          <text x="1450" y="560" fontStyle="italic">
            ∂L/∂W = δ · a<tspan dy="-6" fontSize="11">T</tspan>
          </text>
        </g>

        {/* Matrix Tensor representation - Mid Left */}
        <g fill="#94a3b8" fontFamily="monospace" fontSize="13" opacity="0.75">
          <text x="120" y="520">⎡ w₁₁  w₁₂  w₁₃ ⎤</text>
          <text x="120" y="542">⎢ w₂₁  w₂₂  w₂₃ ⎥</text>
          <text x="120" y="564">⎣ w₃₁  w₃₂  w₃₃ ⎦</text>
          <text x="280" y="544" fontStyle="italic">· ∇ f(x) = J_f</text>
        </g>

        {/* Loss Function & Probability - Bottom Left */}
        <g fill="#93c5fd" fontFamily="serif" fontSize="17" opacity="0.85">
          <text x="140" y="740" fontStyle="italic">
            L<tspan dy="3" fontSize="12">CE</tspan><tspan dy="-3"> = − ∑ y</tspan><tspan dy="3" fontSize="11">i</tspan><tspan dy="-3"> log(ŷ</tspan><tspan dy="3" fontSize="11">i</tspan><tspan dy="-3">)</tspan>
          </text>
          <text x="180" y="830" fontStyle="italic">
            σ(z) = 1 / (1 + e<tspan dy="-7" fontSize="12">−z</tspan><tspan dy="7">)</tspan>
          </text>
          <text x="120" y="910" fontStyle="italic" fontSize="15">
            D<tspan dy="3" fontSize="11">KL</tspan><tspan dy="-3">(P || Q) = ∑ P(x) log(P(x)/Q(x))</tspan>
          </text>
        </g>

        {/* Softmax & Normal Distribution - Bottom Right */}
        <g fill="#cbd5e1" fontFamily="serif" fontSize="16" opacity="0.8">
          <text x="1350" y="720" fontStyle="italic">
            P(y = c | x) = e<tspan dy="-6" fontSize="11">z_c</tspan><tspan dy="6"> / ∑ e</tspan><tspan dy="-6" fontSize="11">z_j</tspan>
          </text>
          <text x="1400" y="810" fontStyle="italic">
            N(x; μ, Σ) = </text>
          <text x="1510" y="798" fontStyle="italic" fontSize="14">1</text>
          <line x1="1500" y1="806" x2="1600" y2="806" stroke="#cbd5e1" strokeWidth="1" />
          <text x="1502" y="822" fontStyle="italic" fontSize="14">√(2π)<tspan dy="-4" fontSize="10">k</tspan><tspan dy="4">|Σ|</tspan></text>
          <text x="1605" y="810" fontStyle="italic">exp(−½(x−μ)<tspan dy="-6" fontSize="11">T</tspan><tspan dy="6">Σ</tspan><tspan dy="-6" fontSize="11">−1</tspan><tspan dy="6">(x−μ))</tspan></text>
          
          <text x="1480" y="890" fontStyle="italic" fontSize="15">
            ω = √(k/m) = 2π / T
          </text>
        </g>

        {/* Vector coordinate axes & geometric projection - Top Center-ish Left */}
        <g stroke="#38bdf8" strokeWidth="1" opacity="0.4" fill="none">
          <line x1="720" y1="120" x2="720" y2="240" />
          <line x1="720" y1="240" x2="840" y2="240" />
          <line x1="720" y1="240" x2="640" y2="300" />
          <line x1="720" y1="240" x2="810" y2="160" strokeDasharray="3 3" stroke="#818cf8" />
          <circle cx="810" cy="160" r="3" fill="#818cf8" />
          <text x="820" y="160" fill="#93c5fd" fontSize="12" fontFamily="monospace">v = [x, y, z]ᵀ</text>
        </g>

        {/* Hyperbolic / Trigonometric identities - Center Top */}
        <g fill="#93c5fd" fontFamily="serif" fontSize="15" opacity="0.75">
          <text x="960" y="150" fontStyle="italic">
            1 − (1 / (n + 2))<tspan dy="-6" fontSize="11">n+1</tspan><tspan dy="6"> ≤ ∫</tspan><tspan dy="4" fontSize="11">0</tspan><tspan dy="-10" fontSize="11">1</tspan><tspan dy="6"> (1 − x</tspan><tspan dy="-6" fontSize="11">n</tspan><tspan dy="6">) dx</tspan>
          </text>
        </g>

        {/* Constellation lines & Technical grid crosshairs */}
        <g stroke="#60a5fa" strokeWidth="0.5" opacity="0.35">
          <line x1="100" y1="100" x2="110" y2="100" />
          <line x1="105" y1="95" x2="105" y2="105" />
          <line x1="1800" y1="120" x2="1810" y2="120" />
          <line x1="1805" y1="115" x2="1805" y2="125" />
          <line x1="1750" y1="950" x2="1760" y2="950" />
          <line x1="1755" y1="945" x2="1755" y2="955" />
          <circle cx="580" cy="140" r="28" stroke="#38bdf8" strokeDasharray="2 4" fill="none" />
          <circle cx="1250" cy="280" r="18" stroke="#818cf8" strokeDasharray="3 3" fill="none" />
        </g>
      </svg>
    </div>
  );
}

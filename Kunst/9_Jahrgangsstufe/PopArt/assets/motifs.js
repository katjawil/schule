/* Pop-Art-Studio – eigene Motiv-Illustrationen (selbst gezeichnet, frei nutzbar im Projekt).
   Bereiche mit class="a|b|c" werden im Farblabor eingefärbt. viewBox 0 0 200 200. */
const MOTIFS = {
  dose: { name: 'Getränkedose', svg: `
    <rect class="a" x="55" y="38" width="90" height="140" rx="12"/>
    <rect class="b" x="55" y="82" width="90" height="52"/>
    <text x="100" y="121" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="32" fill="#111" stroke="none">POP</text>
    <ellipse class="c" cx="100" cy="38" rx="45" ry="13"/>
    <ellipse cx="100" cy="36" rx="15" ry="5" fill="none" stroke-width="4"/>
    <rect x="68" y="52" width="8" height="112" rx="4" fill="#fff" stroke="none" opacity=".75"/>` },
  donut: { name: 'Donut', svg: `
    <circle class="a" cx="100" cy="102" r="76"/>
    <path class="b" d="M100 36 C126 34 152 46 161 70 C170 90 158 101 166 119 C172 142 146 160 121 157 C106 168 90 166 80 157 C54 164 34 145 40 121 C30 104 38 84 46 69 C59 43 80 37 100 36 Z"/>
    <circle cx="100" cy="102" r="22" fill="#fff"/>
    <g class="c" stroke-width="3">
      <rect x="70" y="58" width="16" height="6" rx="3" transform="rotate(-25 78 61)"/>
      <rect x="118" y="56" width="16" height="6" rx="3" transform="rotate(20 126 59)"/>
      <rect x="140" y="96" width="16" height="6" rx="3" transform="rotate(70 148 99)"/>
      <rect x="56" y="100" width="16" height="6" rx="3" transform="rotate(-60 64 103)"/>
      <rect x="92" y="136" width="16" height="6" rx="3" transform="rotate(10 100 139)"/>
      <rect x="126" y="130" width="16" height="6" rx="3" transform="rotate(-40 134 133)"/>
      <rect x="66" y="132" width="16" height="6" rx="3" transform="rotate(35 74 135)"/>
    </g>` },
  eis: { name: 'Eistüte', svg: `
    <path class="a" d="M56 96 L144 96 L100 190 Z"/>
    <path d="M72 96 L111 172 M92 96 L121 152 M112 96 L131 131 M128 96 L88 172 M108 96 L79 152 M88 96 L69 131" fill="none" stroke-width="3"/>
    <path class="b" d="M44 100 C34 62 70 46 100 51 C130 46 166 62 156 100 C141 93 131 106 118 97 C106 108 94 108 82 97 C70 106 58 93 44 100 Z"/>
    <circle class="c" cx="100" cy="42" r="27"/>
    <circle cx="112" cy="32" r="6" fill="#fff" stroke="none" opacity=".8"/>` },
  kopfhoerer: { name: 'Kopfhörer', svg: `
    <path d="M42 118 C42 36 158 36 158 118" fill="none" stroke-width="22"/>
    <path class="bs" d="M42 118 C42 36 158 36 158 118" fill="none" stroke-width="9"/>
    <rect class="a" x="20" y="104" width="44" height="74" rx="19"/>
    <rect class="a" x="136" y="104" width="44" height="74" rx="19"/>
    <rect class="c" x="57" y="112" width="15" height="58" rx="7"/>
    <rect class="c" x="128" y="112" width="15" height="58" rx="7"/>
    <circle cx="42" cy="141" r="9" fill="#fff" stroke-width="4"/>
    <circle cx="158" cy="141" r="9" fill="#fff" stroke-width="4"/>` },
  controller: { name: 'Gaming-Controller', svg: `
    <path class="a" d="M42 78 Q44 58 66 58 H134 Q156 58 158 78 L174 140 Q178 164 156 166 Q140 167 130 146 L122 132 H78 L70 146 Q60 167 44 166 Q22 164 26 140 Z"/>
    <path class="b" d="M58 84 h12 v12 h12 v12 h-12 v12 h-12 v-12 h-12 v-12 h12 z" stroke-width="4"/>
    <g class="c" stroke-width="4"><circle cx="142" cy="86" r="7"/><circle cx="155" cy="100" r="7"/><circle cx="129" cy="100" r="7"/><circle cx="142" cy="114" r="7"/></g>
    <circle class="b" cx="84" cy="130" r="12"/><circle class="b" cx="116" cy="130" r="12"/>
    <rect x="90" y="74" width="20" height="8" rx="4" fill="#111" stroke="none"/>` },
  sneaker: { name: 'Sneaker', svg: `
    <path class="c" d="M20 138 H184 Q188 162 165 162 H40 Q18 162 20 138 Z"/>
    <path class="a" d="M26 138 Q24 100 50 88 L92 70 Q105 63 113 77 Q125 98 151 104 Q180 110 184 131 L184 138 Z"/>
    <path class="b" d="M151 104 Q180 110 184 131 L184 138 H152 Q141 121 151 104 Z"/>
    <path class="b" d="M60 126 L98 98 L94 113 L130 101 L92 132 L96 118 Z" stroke-width="4"/>
    <path class="b" d="M29 114 Q31 94 47 89 L52 111 Z" stroke-width="4"/>
    <path d="M86 80 L98 94 M95 76 L107 91 M104 73 L114 87" fill="none" stroke-width="4"/>
    <path d="M24 150 H184" fill="none" stroke-width="3"/>` },
};
if (typeof module !== 'undefined') module.exports = MOTIFS;

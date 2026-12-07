export function BongoCat({ paw }) {
  const isLeftDown = paw === 'left'
  const isRightDown = paw === 'right'

  return (
    <div className="bongo-cat-wrapper" aria-hidden="true">
      <svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="bongo-cat-svg">
        {/* Thân và đầu mèo */}
        <path
          d="M40 165 C55 95, 85 65, 118 55 L145 20 L168 48 C195 52, 222 65, 242 82 L272 68 L268 108 C280 128, 288 152, 292 178 Z"
          fill="#FFFFFF" stroke="#111111" strokeWidth="7" strokeLinejoin="round"
        />

        {/* Mắt và miệng */}
        <circle cx="132" cy="96" r="6.5" fill="#111111" />
        <circle cx="194" cy="112" r="6.5" fill="#111111" />
        <path
          d="M152 106 Q160 116 168 109 Q175 119 183 112"
          stroke="#111111" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none"
        />

        {/* Tay trái (đập xuống hoặc giơ lên) */}
        {isLeftDown ? (
          <g className="paw-down">
            <path
              d="M68 145 C58 165, 82 182, 102 165 C108 158, 106 146, 98 140"
              fill="#FFFFFF" stroke="#111111" strokeWidth="7" strokeLinecap="round"
            />
            {/* Tia hiệu ứng gõ phím */}
            <path d="M52 142 L38 134 M48 158 L32 158 M56 172 L44 182" stroke="#D9381E" strokeWidth="5" strokeLinecap="round" />
          </g>
        ) : (
          <g className="paw-up">
            <path
              d="M72 142 C60 112, 92 98, 106 122 C110 130, 106 142, 98 148"
              fill="#FFFFFF" stroke="#111111" strokeWidth="7" strokeLinecap="round"
            />
            {/* Đệm chân hồng */}
            <ellipse cx="86" cy="126" rx="5.5" ry="7" fill="#F4A8B8" />
            <circle cx="77" cy="116" r="2.8" fill="#F4A8B8" />
            <circle cx="86" cy="113" r="2.8" fill="#F4A8B8" />
            <circle cx="94" cy="117" r="2.8" fill="#F4A8B8" />
          </g>
        )}

        {/* Tay phải (đập xuống hoặc giơ lên) */}
        {isRightDown ? (
          <g className="paw-down">
            <path
              d="M210 158 C205 178, 232 192, 248 174 C254 166, 250 154, 240 148"
              fill="#FFFFFF" stroke="#111111" strokeWidth="7" strokeLinecap="round"
            />
            <path d="M258 152 L272 144 M262 168 L278 168 M254 182 L266 192" stroke="#D9381E" strokeWidth="5" strokeLinecap="round" />
          </g>
        ) : (
          <g className="paw-up">
            <path
              d="M206 154 C202 122, 236 112, 246 138 C249 148, 244 158, 234 162"
              fill="#FFFFFF" stroke="#111111" strokeWidth="7" strokeLinecap="round"
            />
            {/* Đệm chân hồng */}
            <ellipse cx="226" cy="142" rx="5.5" ry="7" fill="#F4A8B8" />
            <circle cx="217" cy="132" r="2.8" fill="#F4A8B8" />
            <circle cx="226" cy="129" r="2.8" fill="#F4A8B8" />
            <circle cx="234" cy="133" r="2.8" fill="#F4A8B8" />
          </g>
        )}
      </svg>
    </div>
  )
}

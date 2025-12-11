const Mark = () => {
    return (
      <svg
        width="25"
        height="25"
        viewBox="0 0 28 29"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g filter="url(#filter0_d_7347_768)">
          <rect x="4" y="4.5" width="20" height="20" rx="10" fill="#4EB3E7" />
          <rect
            x="4.5"
            y="5"
            width="19"
            height="19"
            rx="9.5"
            stroke="#4EB3E7"
          />
          <path
            d="M18.6663 11L12.2497 17.4167L9.33301 14.5"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <defs>
          <filter
            id="filter0_d_7347_768"
            x="0"
            y="0.5"
            width="28"
            height="28"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feColorMatrix
              in="SourceAlpha"
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              result="hardAlpha"
            />
            <feMorphology
              radius="4"
              operator="dilate"
              in="SourceAlpha"
              result="effect1_dropShadow_7347_768"
            />
            <feOffset />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.811667 0 0 0 0 0.853235 0 0 0 0 0.988333 0 0 0 1 0"
            />
            <feBlend
              mode="normal"
              in2="BackgroundImageFix"
              result="effect1_dropShadow_7347_768"
            />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="effect1_dropShadow_7347_768"
              result="shape"
            />
          </filter>
        </defs>
      </svg>
    );
  };
  
  export default Mark;
  
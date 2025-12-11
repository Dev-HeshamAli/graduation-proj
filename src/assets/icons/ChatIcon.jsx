const ChatIcon = () => {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 75 75"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g filter="url(#filter0_d_556_5615)">
        <rect
          x="5.5"
          width="64"
          height="64"
          rx="32"
          fill="url(#paint0_linear_556_5615)"
        />
        <path
          d="M32.5 32H42.5M37.5 27V37M37.5 50C41.0601 50 44.5402 48.9443 47.5003 46.9665C50.4603 44.9886 52.7675 42.1774 54.1298 38.8883C55.4922 35.5992 55.8487 31.98 55.1541 28.4884C54.4596 24.9967 52.7453 21.7894 50.2279 19.2721C47.7106 16.7547 44.5033 15.0404 41.0116 14.3459C37.52 13.6513 33.9008 14.0078 30.6117 15.3702C27.3226 16.7326 24.5114 19.0397 22.5335 21.9997C20.5557 24.9598 19.5 28.4399 19.5 32C19.5 34.88 20.176 37.6 21.38 40.014C22.286 41.836 21.026 44.294 20.546 46.088C20.4397 46.4848 20.4396 46.9026 20.5459 47.2993C20.6523 47.6961 20.8611 48.0579 21.1516 48.3484C21.4421 48.6389 21.8039 48.8478 22.2007 48.9541C22.5974 49.0604 23.0152 49.0603 23.412 48.954C25.206 48.474 27.664 47.214 29.486 48.122C31.9764 49.3586 34.7195 50.0014 37.5 50Z"
          stroke="white"
          strokeWidth="3.2125"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <filter
          id="filter0_d_556_5615"
          x="0.357143"
          y="0"
          width="74.2857"
          height="74.2857"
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
          <feOffset dy="5.14286" />
          <feGaussianBlur stdDeviation="2.57143" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_556_5615"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_556_5615"
            result="shape"
          />
        </filter>
        <linearGradient
          id="paint0_linear_556_5615"
          x1="68.7"
          y1="32"
          x2="5.47557"
          y2="32.3073"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#95D3E4" />
          <stop offset="1" stopColor="#4EB3E7" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default ChatIcon;

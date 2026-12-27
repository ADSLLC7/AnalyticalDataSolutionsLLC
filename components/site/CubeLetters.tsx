// Project the three glyphs onto the same faces at every size.
export default function CubeLetters(){
  return <g fill="white" stroke="none" fillRule="evenodd">
    <path aria-label="A" transform="matrix(1 .56 -1 .56 0 -31)" d="M-18 16 -6 -16H6L18 16H8L6 10H-6L-8 16ZM-4 3H4L0 -8Z"/>
    <path aria-label="D" transform="matrix(1 .57 0 1 -27 16)" d="M-14 -17H-2Q15 -17 15 0T-2 17H-14ZM-5 -9V9H-2Q6 9 6 0T-2 -9Z"/>
    <path aria-label="S" transform="matrix(1 -.57 0 1 27 16)" d="M13 -13 8 -6Q-4 -13 -5 -8C-6 -4 14 -6 14 6Q14 18 0 18Q-9 18 -15 12L-10 5Q3 14 5 8C6 4 -14 6 -14 -6Q-14 -18 0 -18Q8 -18 13 -13Z"/>
  </g>
}

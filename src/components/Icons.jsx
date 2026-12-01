// Authored arrows, one stroke weight, used in every call to action.
const Arrow = ({ d, size = 14 }) => (
  <svg
    className="icon"
    width={size}
    height={size}
    viewBox="0 0 14 14"
    fill="none"
    aria-hidden="true"
  >
    <path d={d} stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const ArrowUpRight = (props) => (
  <Arrow d="M3 11L11 3M11 3H4.5M11 3V9.5" {...props} />
);

export const ArrowRight = (props) => (
  <Arrow d="M1 7H12M12 7L7.5 2.5M12 7L7.5 11.5" {...props} />
);

export const ArrowLeft = (props) => (
  <Arrow d="M13 7H2M2 7L6.5 2.5M2 7L6.5 11.5" {...props} />
);

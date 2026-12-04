// Generic "P"-style placeholder mark used for the Phenom solution tile.
// Replace with the official asset if you have brand permission.
import PhenomMarkLogo from "../../public/images/P_icon_white.png"
export default function PhenomMark({ className = "" }) {
  return (
    <img src={PhenomMarkLogo} alt="" srcset="" className="h-8 w-6"/>
    // <svg
    //   viewBox="0 0 32 32"
    //   className={className}
    //   fill="#fff"
    //   stroke="currentColor"
    //   strokeWidth="3.2"
    //   strokeLinecap="round"
    //   aria-hidden="true"
    // >
    //   <circle cx="18" cy="12" r="7" />
    //   <path d="M10 30 C 10 22, 12 19, 14 17" />
    // </svg>

  );
}

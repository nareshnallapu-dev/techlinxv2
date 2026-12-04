// Generic "P"-style placeholder mark used for the Phenom solution tile.
// Replace with the official asset if you have brand permission.
import TechlinxMarkLogo from "../../public/images/tlxicon.svg"
export default function TechlinxMark({ className = "" }) {
  return (
    <img src={TechlinxMarkLogo} alt="" srcset="" className="h-10 w-8"/>
  );
}

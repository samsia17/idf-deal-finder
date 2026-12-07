import data from "../lib/content";

/** Small [CONFIRM] marker for unverified supplier specs. Global switch: showConfirmTags. */
export default function Confirm({ show = true }) {
  if (!show || !data.showConfirmTags) return null;
  return (
    <span className="confirm-tag" title="Supplier spec — confirm on the sample before publishing">
      confirm
    </span>
  );
}

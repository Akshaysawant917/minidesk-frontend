import { secondaryButton } from "./styles";

export default function LoadMore({ loading, onClick, children }) {
  return (
    <div className="flex justify-center pt-2">
      <button type="button" onClick={onClick} disabled={loading} className={secondaryButton}>
        {loading ? "Loading..." : children}
      </button>
    </div>
  );
}

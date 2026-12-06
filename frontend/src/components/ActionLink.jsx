import { linkKind, linkUrl, openPopup } from "../config.js";
import { playClick } from "../utils/audio.js";

/**
 * Enllaç robust: si el destí és extern, renderitza un <a href> real
 * (funciona encara que el popup estigui bloquejat o el JS falli).
 * Els destins interns es queden com a <button>.
 */
export default function ActionLink({
  link,
  className = "",
  children,
  onNavigate,
  popupOptions,
  name = "urukais-portal",
  title
}) {
  const kind = linkKind(link);
  const url = linkUrl(link);
  const label = children ?? link.label;

  if ((kind === "portal" || kind === "external") && url) {
    return (
      <a
        className={className}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        title={title || `${link.label} (s'obre en una finestra nova)`}
        onClick={(e) => {
          playClick();
          if (kind !== "portal") return; // deixa que el navegador obri la pestanya
          const win = openPopup(url, name, popupOptions);
          if (win) e.preventDefault(); // si la finestra emergent s'obre, evita la pestanya duplicada
        }}
      >
        {label}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={className}
      title={title}
      onClick={() => {
        playClick();
        onNavigate && onNavigate(kind);
      }}
    >
      {label}
    </button>
  );
}

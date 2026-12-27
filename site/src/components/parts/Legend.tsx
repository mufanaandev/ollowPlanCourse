import { parts } from "./parts";

export function Legend() {
  return (
    <div className="legend" role="group" aria-label="Colors of the parts">
      {parts.map((part) => (
        <span key={part.id} className="legendItem" data-part={part.id}>
          <b>{part.name}</b>
          <small>{part.about}</small>
        </span>
      ))}
    </div>
  );
}

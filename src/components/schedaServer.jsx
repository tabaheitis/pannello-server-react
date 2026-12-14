import { statoServer } from "../calcoli";
import BadgeStato from "./badgeStato";

function SchedaServer({ server }) {
  const stato = statoServer(server);

  return (
    <article className={`scheda scheda-${stato}`}>

      <h3>{server.nome}</h3>

      <BadgeStato stato={stato} />

      <p><strong>Ruolo:</strong> {server.ruolo}</p>
      <p><strong>Sede:</strong> {server.sede}</p>
      <p><strong>IP:</strong> {server.ip}</p>

      <p>
        <strong>CPU:</strong>{" "}
        {server.cpu === null ? "—" : `${server.cpu}%`}
      </p>

      <p>
        <strong>Latenza:</strong>{" "}
        {server.latenza === null
          ? "—"
          : `${server.latenza} ms`}
      </p>

      <p>
        <strong>Servizi:</strong>{" "}
        {server.servizi.length > 0
          ? server.servizi.join(", ")
          : "nessuno"}
      </p>

      <p>
        <strong>Manutenzione:</strong>{" "}
        {server.manutenzione
          ? `${server.manutenzione.data} - ${server.manutenzione.motivo}`
          : "nessuna in programma"}
      </p>

    </article>
  );
}

export default SchedaServer;
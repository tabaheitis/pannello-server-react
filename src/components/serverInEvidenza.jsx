import SchedaServer from "./schedaServer";

function ServerInEvidenza({ cercato, server }) {
  return (
    <section className="evidenza">

      <h2>Server cercato: {cercato}</h2>

      {server === undefined
        ? (
          <p className="non-trovato">
            Server non trovato
          </p>
        )
        : (
          <SchedaServer server={server} />
        )}

    </section>
  );
}

export default ServerInEvidenza;
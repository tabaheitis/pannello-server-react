import SchedaServer from "./schedaServer";

function GrigliaServer({ servers }) {
  return (
    <section className="griglia">
      {servers.map((server, index) => (
        <SchedaServer
          key={index}
          server={server}
        />
      ))}
    </section>
  );
}

export default GrigliaServer;
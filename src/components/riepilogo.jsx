function Riepilogo({
  ok,
  attenzione,
  critici,
  offline,
  mediaCpu,
  lento
}) {
  return (
    <section className="riepilogo">

      <div className="casella">
        <h3>Operativi</h3>
        <p>{ok}</p>
      </div>

      <div className="casella">
        <h3>Attenzione</h3>
        <p>{attenzione}</p>
      </div>

      <div className="casella">
        <h3>Critici</h3>
        <p>{critici}</p>
      </div>

      <div className="casella">
        <h3>Offline</h3>
        <p>{offline}</p>
      </div>

      <div className="casella">
        <h3>CPU media</h3>
        <p>
          {mediaCpu === null
            ? "—"
            : `${mediaCpu.toFixed(1)}%`}
        </p>
      </div>

      <div className="casella">
        <h3>Più lento</h3>
        <p>
          {lento === null
            ? "—"
            : `${lento.nome} (${lento.latenza} ms)`}
        </p>
      </div>

    </section>
  );
}

export default Riepilogo;
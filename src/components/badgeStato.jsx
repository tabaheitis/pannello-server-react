function BadgeStato({ stato }) {
  const etichetta =
    stato === "ok"
      ? "Operativo"
      : stato === "attenzione"
      ? "Attenzione"
      : stato === "critico"
      ? "Critico"
      : "Offline";

  return (
    <span className={`badge badge-${stato}`}>
      {etichetta}
    </span>
  );
}

export default BadgeStato;
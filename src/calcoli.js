export const SOGLIE = {
  attenzione: 70,
  critico: 90
};

export function statoServer(server) {
  return !server.online
    ? "offline"
    : server.cpu >= SOGLIE.critico
    ? "critico"
    : server.cpu >= SOGLIE.attenzione
    ? "attenzione"
    : "ok";
}

export function contaPerStato(servers, stato) {
  return servers.filter(
    server => statoServer(server) === stato
  ).length;
}

export function cpuMedia(servers) {
  const online = servers.filter(server => server.online);

  if (online.length === 0) return null;

  const somma = online.reduce(
    (totale, server) => totale + server.cpu,
    0
  );

  return somma / online.length;
}

export function piuLento(servers) {
  const online = servers.filter(server => server.online);

  if (online.length === 0) return null;

  return online.reduce((lento, server) =>
    lento === null || server.latenza > lento.latenza
      ? server
      : lento
  , null);
}

export function trovaServer(servers, nome) {
  return servers.find(server => server.nome === nome);
}
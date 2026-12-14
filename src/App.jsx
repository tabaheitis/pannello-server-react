import "./App.css";

import { sistema, servers, avvisi } from "./dati";

import {
  contaPerStato,
  cpuMedia,
  piuLento,
  trovaServer
} from "./calcoli";

import Intestazione from "./components/intestazione";
import Riepilogo from "./components/riepilogo";
import GrigliaServer from "./components/GrigliaServer";
import ServerInEvidenza from "./components/serverInEvidenza";
import Avvisi from "./components/avvisi";

function App() {

  const online = servers.filter(server => server.online).length;

  const ok = contaPerStato(servers, "ok");
  const attenzione = contaPerStato(servers, "attenzione");
  const critici = contaPerStato(servers, "critico");
  const offline = contaPerStato(servers, "offline");

  const mediaCpu = cpuMedia(servers);
  const lento = piuLento(servers);

  const cercato = "db-01";
  const server = trovaServer(servers, cercato);

  return (
    <div className="pannello">

      <Intestazione
        nome={sistema.nome}
        aggiornato={sistema.aggiornato}
        online={online}
        totale={servers.length}
      />

      <Riepilogo
        ok={ok}
        attenzione={attenzione}
        critici={critici}
        offline={offline}
        mediaCpu={mediaCpu}
        lento={lento}
      />

      <h2>Tutti i server</h2>

      <GrigliaServer servers={servers} />

      <ServerInEvidenza
        cercato={cercato}
        server={server}
      />

      <Avvisi elenco={avvisi} />

    </div>
  );
}

export default App;
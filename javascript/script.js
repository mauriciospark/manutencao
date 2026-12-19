/*
  ============================================================================
  PROPRIETÁRIO: Mauricio Spark
  MARCA:        SparkMauricio
  PROJETO:      Manutenção
  VERSÃO:       v1.0.0
  LINHAGEM:     SPARK
  ============================================================================
  Documento de Planejamento de Escopo
  COPYRIGHT: © 2026 / Mauricio Spark. Todos os direitos reservados.
  ============================================================================
*/
const KEY = "manutencao_os_v1",
  ST = ["Recebido", "Em processo", "Já pode entregar", "Entregue ao cliente"];
let dados = [],
  pend = [];
const $ = (id) => document.getElementById(id);
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const fmt = (n) => String(n).padStart(4, "0");
const fmtD = (d) => (d ? new Date(d).toLocaleString("pt-BR") : "");
const COLS = [
  ["Nº", (o) => fmt(o.num)],
  ["Entrada", (o) => fmtD(o.criado)],
  ["Cliente", (o) => o.nome],
  ["Telefone", (o) => o.tel],
  ["E-mail", (o) => o.email],
  ["Marca", (o) => o.marca],
  ["Modelo", (o) => o.modelo],
  ["Nº de série", (o) => o.serie],
  ["Fotos", (o) => o.fotos.length],
  ["Recebido por", (o) => o.atend],
  ["Técnico", (o) => o.tecnico],
  ["Diagnóstico", (o) => o.diag],
  ["Status", (o) => o.status],
  ["Pronto em", (o) => fmtD(o.prontoEm)],
  ["Cliente já recebeu?", (o) => (o.status === ST[3] ? "Sim" : "Não")],
  ["Recebido pelo cliente em", (o) => fmtD(o.entregueEm)],
];
function carregar() {
  try {
    dados = JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch (e) {
    dados = [];
  }
  let m = Math.max(0, ...dados.map((o) => o.num || 0)),
    mud = false;
  for (let i = dados.length - 1; i >= 0; i--)
    if (!dados[i].num) {
      dados[i].num = ++m;
      mud = true;
    }
  if (mud) gravar();
}
function proximoNum() {
  let c = 0;
  try {
    c = +localStorage.getItem(KEY + "_seq") || 0;
  } catch (e) {}
  c = Math.max(c, ...dados.map((o) => o.num || 0)) + 1;
  try {
    localStorage.setItem(KEY + "_seq", c);
  } catch (e) {}
  return c;
}
function renderRec() {
  renderProntos();
  const q = $("busca").value.toLowerCase(),
    f = $("filtroR").value;
  const l = dados.filter(
    (o) =>
      (!f || o.status === f) &&
      (!q ||
        (
          fmt(o.num) +
          " " +
          o.nome +
          " " +
          o.marca +
          " " +
          o.modelo +
          " " +
          o.serie
        )
          .toLowerCase()
          .includes(q)),
  );
  $("contR").textContent = l.length + " de " + dados.length;
  $("listaR").innerHTML = l.length
    ? l
        .map(
          (o) =>
            `<div class="item s${ST.indexOf(o.status)}"><div class="num">Nº ${fmt(o.num)}</div><div class="inf"><strong>${esc(o.marca)} ${esc(o.modelo)}</strong><br><span class="mut">${esc(o.nome)} · ${esc(o.tel)} · Série: ${esc(o.serie) || "—"}<br>Recebido por ${esc(o.atend)} em ${new Date(o.criado).toLocaleString("pt-BR")}${o.entregueEm ? "<br>Cliente recebeu em " + fmtD(o.entregueEm) : ""}</span></div><span class="badge b${ST.indexOf(o.status)}">${o.status}</span>${o.status === ST[3] ? `<button class="btn sec" onclick="desfazer('${o.id}')">Desfazer</button>` : ""}</div>`,
        )
        .join("")
    : '<p class="mut">Nenhum computador encontrado.</p>';
}
function renderProntos() {
  const l = dados
    .filter((o) => o.status === ST[2])
    .sort((a, b) => ((a.prontoEm || "") < (b.prontoEm || "") ? -1 : 1));
  $("prontos").hidden = !l.length;
  $("nPronto").textContent = l.length;
  $("bdg").textContent = l.length ? "(" + l.length + ")" : "";
  $("listaPronto").innerHTML = l
    .map(
      (o) =>
        `<div class="item s2"><div class="num">Nº ${fmt(o.num)}</div><div class="inf"><strong>${esc(o.marca)} ${esc(o.modelo)}</strong> — ${esc(o.nome)}<br><span class="mut">Tel: ${esc(o.tel)}${o.email ? " · " + esc(o.email) : ""} · Técnico: ${esc(o.tecnico)}${o.prontoEm ? " · Pronto em " + fmtD(o.prontoEm) : ""}</span></div><button class="btn" onclick="entregar('${o.id}')">✔ Cliente já recebeu</button></div>`,
    )
    .join("");
}
function entregar(id) {
  carregar();
  const o = dados.find((x) => x.id === id);
  if (
    !o ||
    !confirm(
      "Confirmar que o cliente " +
        o.nome +
        " já recebeu o computador Nº " +
        fmt(o.num) +
        "?",
    )
  )
    return;
  const bk = { ...o };
  o.status = ST[3];
  o.entregueEm = new Date().toISOString();
  if (!gravar()) Object.assign(o, bk);
  renderRec();
}
function desfazer(id) {
  carregar();
  const o = dados.find((x) => x.id === id);
  if (
    !o ||
    !confirm(
      "Desfazer a entrega do Nº " +
        fmt(o.num) +
        '? Ele volta para "Já pode entregar".',
    )
  )
    return;
  o.status = ST[2];
  delete o.entregueEm;
  gravar();
  renderRec();
}
function listaRel() {
  const q = $("buscaP").value.toLowerCase().trim(),
    f = $("filtroP").value;
  return dados
    .filter(
      (o) =>
        (!f || o.status === f) &&
        (!q ||
          COLS.map((c) => c[1](o))
            .join(" ")
            .toLowerCase()
            .includes(q)),
    )
    .sort((a, b) => a.num - b.num);
}
function tabelaHtml(l, cor) {
  return `<table><thead><tr>${COLS.map((c) => `<th>${c[0]}</th>`).join("")}</tr></thead><tbody>${l
    .map(
      (o) =>
        `<tr>${COLS.map((c) => {
          const v = esc(c[1](o));
          return `<td>${cor && c[0] === "Status" ? `<span class="badge b${ST.indexOf(o.status)}">${v}</span>` : v}</td>`;
        }).join("")}</tr>`,
    )
    .join("")}</tbody></table>`;
}
function renderRel() {
  const l = listaRel();
  $("resumo").innerHTML =
    ST.map(
      (s, i) =>
        `<div class="card s${i}"><b>${dados.filter((o) => o.status === s).length}</b><span class="mut">${s}</span></div>`,
    ).join("") +
    `<div class="card"><b>${dados.length}</b><span class="mut">Total</span></div>`;
  $("contP").textContent = l.length + " de " + dados.length;
  $("tabP").innerHTML = l.length
    ? tabelaHtml(l, true)
    : '<p class="mut">Nenhum computador encontrado.</p>';
}
function imprimirRel() {
  const l = listaRel(),
    f = $("filtroP").value;
  $("print").innerHTML =
    `<h1>Relatório de Manutenção</h1><p>Emitido em ${fmtD(new Date())} · ${l.length} computador(es)${f ? " · Filtro: " + esc(f) : ""}</p>` +
    tabelaHtml(l, false);
  window.print();
}
function csv() {
  const q = (v) => '"' + String(v ?? "").replace(/"/g, '""') + '"';
  const t = [COLS.map((c) => q(c[0])).join(";")]
    .concat(listaRel().map((o) => COLS.map((c) => q(c[1](o))).join(";")))
    .join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob(["\ufeff" + t], { type: "text/csv;charset=utf-8" }),
  );
  a.download = "relatorio-manutencao.csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function gravar() {
  try {
    localStorage.setItem(KEY, JSON.stringify(dados));
    return true;
  } catch (e) {
    alert(
      "Não foi possível salvar: armazenamento do navegador cheio. Use menos/menores fotos.",
    );
    return false;
  }
}
function aba(x) {
  carregar();
  ["R", "L", "P"].forEach((k) => {
    $(k).hidden = x !== k;
    $("t" + k).classList.toggle("on", x === k);
  });
  if (x === "R") renderRec();
  if (x === "L") renderLab();
  if (x === "P") renderRel();
}
function reduzir(file) {
  return new Promise((res) => {
    const fr = new FileReader();
    fr.onload = () => {
      const im = new Image();
      im.onload = () => {
        const m = 800,
          k = Math.min(1, m / Math.max(im.width, im.height));
        const c = document.createElement("canvas");
        c.width = im.width * k;
        c.height = im.height * k;
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        res(c.toDataURL("image/jpeg", 0.7));
      };
      im.onerror = () => res(null);
      im.src = fr.result;
    };
    fr.onerror = () => res(null);
    fr.readAsDataURL(file);
  });
}
async function prever() {
  pend = (await Promise.all([...$("fotos").files].map(reduzir))).filter(
    Boolean,
  );
  $("prev").innerHTML = pend.map((s) => `<img src="${s}">`).join("");
}
function salvarRec(e) {
  e.preventDefault();
  carregar();
  const o = {
    id: Date.now().toString(36),
    num: proximoNum(),
    criado: new Date().toISOString(),
    nome: $("nome").value.trim(),
    tel: $("tel").value.trim(),
    email: $("email").value.trim(),
    marca: $("marca").value.trim(),
    modelo: $("modelo").value.trim(),
    serie: $("serie").value.trim(),
    atend: $("atend").value.trim(),
    fotos: pend,
    status: ST[0],
    diag: "",
    tecnico: "",
  };
  dados.unshift(o);
  if (!gravar()) {
    dados.shift();
    return;
  }
  const at = o.atend;
  e.target.reset();
  $("atend").value = at;
  pend = [];
  $("prev").innerHTML = "";
  renderRec();
  $("msgR").textContent = "Entrada registrada: Nº " + fmt(o.num) + ".";
  setTimeout(() => ($("msgR").textContent = ""), 4000);
}
function renderLab() {
  const f = $("filtro").value,
    l = dados.filter((o) => !f || o.status === f);
  $("cont").textContent = l.length + " equipamento(s)";
  $("lista").innerHTML = l.length
    ? l
        .map(
          (o) => `<div class="card s${ST.indexOf(o.status)}" id="c${o.id}">
  <div class="top"><strong>Nº ${fmt(o.num)} — ${esc(o.marca)} ${esc(o.modelo)}</strong><span class="badge b${ST.indexOf(o.status)}">${o.status}</span></div>
  <p class="mut">Entrada: ${new Date(o.criado).toLocaleString("pt-BR")} · Recebido por: ${esc(o.atend)}</p>
  <p><b>Cliente:</b> ${esc(o.nome)} · ${esc(o.tel)} ${o.email ? "· " + esc(o.email) : ""}<br><b>Nº de série:</b> ${esc(o.serie) || "—"}</p>
  <div class="fotos">${o.fotos.map((s) => `<img src="${s}">`).join("")}</div>
  <div class="grid" style="margin-top:12px">
   <div><label>Técnico responsável</label><input id="t${o.id}" value="${esc(o.tecnico)}" ${o.status === ST[3] ? "disabled" : ""}></div>
   <div><label>Status</label><select id="s${o.id}" ${o.status === ST[3] ? "disabled" : ""}>${(o.status === ST[3] ? ST : ST.slice(0, 3)).map((s) => `<option${s === o.status ? " selected" : ""}>${s}</option>`).join("")}</select></div>
  </div>
  <div style="margin-top:12px"><label>Diagnóstico / avaliação técnica</label><textarea id="d${o.id}" ${o.status === ST[3] ? "disabled" : ""}>${esc(o.diag)}</textarea></div>
  <div class="row">${o.status === ST[3] ? '<span class="mut">Cliente já recebeu em ' + fmtD(o.entregueEm) + "</span>" : `<button class="btn" onclick="salvarLab('${o.id}')">Salvar</button>`}
  ${[ST[2], ST[3]].includes(o.status) ? `<button class="btn sec" onclick="imprimir('${o.id}')">🖨️ Comprovante de entrega</button>` : ""}
  <button class="btn sec" onclick="excluir('${o.id}')">Excluir</button></div></div>`,
        )
        .join("")
    : '<p class="mut">Nenhum equipamento na fila.</p>';
}
function salvarLab(id) {
  const o = dados.find((x) => x.id === id);
  if (!o || o.status === ST[3]) return;
  const novo = $("s" + id).value;
  if (
    novo === ST[2] &&
    (!$("t" + id).value.trim() || !$("d" + id).value.trim())
  ) {
    alert(
      'Para marcar "Já pode entregar", preencha o técnico e o diagnóstico.',
    );
    return;
  }
  const bk = { ...o };
  o.tecnico = $("t" + id).value.trim();
  o.diag = $("d" + id).value.trim();
  o.status = novo;
  if (novo === ST[2]) {
    if (!o.prontoEm) o.prontoEm = new Date().toISOString();
  } else delete o.prontoEm;
  if (!gravar()) Object.assign(o, bk);
  renderLab();
  renderProntos();
}
function excluir(id) {
  if (confirm("Excluir esta OS definitivamente?")) {
    dados = dados.filter((o) => o.id !== id);
    gravar();
    renderLab();
    renderProntos();
  }
}
function imprimir(id) {
  const o = dados.find((x) => x.id === id);
  $("print").innerHTML = `<h1>Comprovante de Entrega — Nº ${fmt(o.num)}</h1>
 <p>Emitido em ${new Date().toLocaleString("pt-BR")} · Entrada em ${new Date(o.criado).toLocaleString("pt-BR")}</p>
 <h2>Cliente</h2><p><b>Nome:</b> ${esc(o.nome)}</p><p><b>Telefone:</b> ${esc(o.tel)}${o.email ? " · <b>E-mail:</b> " + esc(o.email) : ""}</p>
 <h2>Equipamento</h2><p><b>Marca/Modelo:</b> ${esc(o.marca)} ${esc(o.modelo)}</p><p><b>Nº de série:</b> ${esc(o.serie) || "—"}</p>
 <h2>Laudo técnico</h2><div class="laudo">${esc(o.diag)}</div>
 <h2>Responsabilidade</h2><p><b>Recebido por (recepção):</b> ${esc(o.atend)}</p><p><b>Técnico responsável (laboratório):</b> ${esc(o.tecnico)}</p>
 <div class="ass"><div>Atendente<br>${esc(o.atend)}</div><div>Técnico<br>${esc(o.tecnico)}</div><div>Cliente (retirada)<br>${esc(o.nome)}</div></div>
 <p style="margin-top:16px;font-size:12px">Data da retirada: ____/____/________</p>`;
  window.print();
}
carregar();
renderRec();

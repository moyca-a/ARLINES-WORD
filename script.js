const homeView = document.getElementById("homeView");
const moduleView = document.getElementById("moduleView");
const moduleTitle = document.getElementById("moduleTitle");
const moduleContent = document.getElementById("moduleContent");

const modules = {
  company: { title: "Companhia", intro: "Gerencie a identidade, a estrutura e o crescimento da sua empresa.", cards: [
    ["building-2","Visão geral","Informações gerais e situação da companhia."],
    ["badge-check","Reputação","Acompanhe a avaliação e a confiança do mercado."],
    ["users","Funcionários","Gerencie equipes e estrutura operacional."]
  ]},
  aircraft: { title: "Aeronaves", intro: "Consulte sua frota e gerencie a operação das aeronaves.", cards: [
    ["plane","Minha frota","Suas aeronaves aparecerão aqui."],
    ["shopping-cart","Comprar aeronaves","Explore opções para ampliar sua frota."],
    ["wrench","Manutenção","Acompanhe as condições e necessidades da frota."]
  ]},
  routes: { title: "Rotas", intro: "Crie ligações entre aeroportos e acompanhe suas operações.", cards: [
    ["route","Minhas rotas","Consulte as rotas operadas pela sua companhia."],
    ["plus-circle","Nova rota","Planeje uma nova ligação entre aeroportos."],
    ["activity","Operações","Acompanhe o desempenho das rotas."]
  ]},
  hubs: { title: "Hubs", intro: "Administre seus aeroportos principais e procure novas oportunidades.", cards: [
    ["map-pin","Meus hubs","Aeroportos sob controle da sua companhia."],
    ["search","Explorar aeroportos","Encontre aeroportos disponíveis para aquisição."],
    ["landmark","Oportunidades","Consulte oportunidades de expansão."]
  ]},
  finance: { title: "Finanças", intro: "Acompanhe o dinheiro, os custos e os resultados da companhia.", cards: [
    ["wallet","Saldo","Seu saldo será apresentado aqui."],
    ["trending-up","Receitas","Acompanhe as entradas financeiras."],
    ["trending-down","Despesas","Consulte custos e despesas operacionais."]
  ]},
  news: { title: "Jornal", intro: "Acompanhe acontecimentos da aviação e do mercado.", news: true },
  partnerships: { title: "Parcerias", intro: "Consulte propostas, alianças e acordos comerciais.", cards: [
    ["inbox","Propostas recebidas","Propostas enviadas por outras companhias."],
    ["handshake","Minhas parcerias","Acordos ativos da sua empresa."],
    ["send","Enviar proposta","Entre em contato com outra companhia."]
  ]},
  market: { title: "Mercado", intro: "Observe as empresas concorrentes e as movimentações do setor.", cards: [
    ["building","Companhias","Consulte as empresas presentes no mercado."],
    ["chart-no-axes-combined","Classificação","Acompanhe o posicionamento das companhias."],
    ["newspaper","Movimentações","Veja aquisições, expansões e mudanças do mercado."]
  ]},
  settings: { title: "Configurações", intro: "Preferências e opções gerais do jogo.", cards: [
    ["sliders-horizontal","Preferências","Ajustes de interface e experiência."],
    ["bell","Notificações","Configure os avisos do jogo."],
    ["shield-check","Privacidade","Opções de segurança da conta."]
  ]},
  account: { title: "Conta", intro: "Informações e opções do seu perfil de jogador.", cards: [
    ["user-round","Perfil","Seus dados de jogador."],
    ["key-round","Acesso","Opções de acesso e segurança."],
    ["log-out","Sair","Encerrar sua sessão."]
  ]}
};

function renderModule(key) {
  const item = modules[key];
  if (!item) return;
  moduleTitle.textContent = item.title;
  let content = `<div class="module-intro"><p>${item.intro}</p></div>`;
  if (item.news) {
    content += `<div class="news-tabs" role="tablist">
      <button class="news-tab active" data-news="Brasil">Brasil</button>
      <button class="news-tab" data-news="Estados Unidos">Estados Unidos</button>
      <button class="news-tab" data-news="World">World</button>
    </div>
    <div class="empty-state"><i data-lucide="newspaper"></i><br>As notícias aparecerão aqui quando o mercado do jogo estiver ativo.</div>`;
  } else {
    content += `<div class="module-grid">${item.cards.map(card => `
      <article class="info-card">
        <div class="card-icon"><i data-lucide="${card[0]}"></i></div>
        <h3>${card[1]}</h3><p>${card[2]}</p>
      </article>`).join("")}</div>`;
  }
  content += `<div class="notice" style="margin-top:18px">Módulo inicial da interface. Os dados e as ações reais serão conectados ao Supabase durante as próximas etapas do desenvolvimento.</div>`;
  moduleContent.innerHTML = content;
  homeView.hidden = true;
  moduleView.hidden = false;
  window.scrollTo(0, 0);
  if (window.lucide) lucide.createIcons();
}

function goHome() {
  moduleView.hidden = true;
  homeView.hidden = false;
  window.scrollTo(0, 0);
}

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => renderModule(button.dataset.page));
});
document.querySelectorAll("[data-open]").forEach(button => {
  button.addEventListener("click", () => renderModule(button.dataset.open));
});
document.getElementById("backButton").addEventListener("click", goHome);

const filterPanel = document.getElementById("filterPanel");
document.getElementById("filterToggle").addEventListener("click", () => {
  filterPanel.hidden = !filterPanel.hidden;
});
document.getElementById("filterClose").addEventListener("click", () => {
  filterPanel.hidden = true;
});
moduleContent.addEventListener("click", event => {
  const tab = event.target.closest("[data-news]");
  if (!tab) return;
  document.querySelectorAll(".news-tab").forEach(item => item.classList.remove("active"));
  tab.classList.add("active");
});

if (window.lucide) lucide.createIcons();

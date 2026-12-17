// Single source of truth for the Lucksrei Systems showcase. Add a product here and run `node tools/systems/build.mjs`.
// Every claim below was checked against the product repo (docs/business-rules.md, docs/status.md) or the already approved /beard/ landing.
export const ORIGIN = "https://sistemas.lucksrei.com";
export const MAIN = "https://lucksrei.com";
export const SUPPORT_EMAIL = "marketing@lucksrei.com";
export const LEGAL = { support: MAIN + "/support/", terms: MAIN + "/terms/", privacy: MAIN + "/privacy/" };

export const PLANS = [
  { days: 30, cents: 2990 },
  { days: 90, cents: 7990 },
  { days: 180, cents: 14990 },
  { days: 365, cents: 26990 }
];
export const brl = (c) => "R$ " + (c / 100).toFixed(2).replace(".", ",");

export const check = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
const I = {
  cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>',
  chart: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
  pct: '<line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
  team: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  mail: '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><polyline points="22,6 12,13 2,6"/>',
  box: '<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5"/><line x1="12" y1="13" x2="12" y2="21"/>',
  scan: '<path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M20 17v2a1 1 0 0 1-1 1h-2M7 20H5a1 1 0 0 1-1-1v-2"/><line x1="8" y1="8" x2="8" y2="16"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="16" y1="8" x2="16" y2="16"/>',
  bag: '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  truck: '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.4 2.4-2.1-.6-.6-2.1z"/>',
  shield: '<path d="M12 2l8 3v6c0 5-3.4 9-8 11-4.6-2-8-6-8-11V5z"/><polyline points="9 12 11 14 15 10"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="16" y2="17"/>',
  alert: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>'
};
export const icon = (k) => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">${I[k]}</svg>`;

const COMMON_FAQ_PAY = [
  ["O pagamento é mensal?", "Não. O pagamento é único para o período escolhido (30, 90, 180 ou 365 dias). Não há cobrança recorrente."],
  ["A licença renova automaticamente?", "Não. É uma licença pré-paga, sem assinatura e sem renovação automática. Para continuar depois do prazo, basta contratar um novo período."],
  ["Quando começa a validade?", "A licença começa na data da ativação ou, no máximo, 30 dias após a aprovação do pagamento, prevalecendo o que ocorrer primeiro. Ativar depois desse limite não reinicia a contagem. Os planos têm 30, 90, 180 ou 365 dias, são pré-pagos e não se renovam automaticamente."]
];
const FAQ_END = [
  ["Como funciona o reembolso?", "O reembolso segue as regras da plataforma em que você comprou (na Hotmart, o prazo para solicitação é de 7 dias) e os direitos previstos em lei, como o de desistência em compras feitas fora do estabelecimento (art. 49 do Código de Defesa do Consumidor). Veja os Termos de Uso."],
  ["Como falar com o suporte?", `Pela <a href="${MAIN}/support/">página de suporte</a> ou pelo e-mail <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>.`]
];

export const PRODUCTS = [
  {
    slug: "beard", theme: "beard", name: "Beard System",
    tagline: "Gestão completa para barbearias",
    audience: "Barbearias",
    appUrl: "https://beard.lucksrei.com",
    store: { android: "https://play.google.com/store/apps/details?id=com.lucksrei.beard.system", ios: "https://apps.apple.com/br/app/beard-system/id6828040621" },
    title: "Beard System: sistema para barbearia com agenda, caixa e comissões | Lucksrei Systems",
    description: "Software de gestão para barbearia: agenda por profissional, clientes, caixa, comissões e financeiro. Licença de 30 a 365 dias, pagamento único, sem renovação automática.",
    ogTitle: "Beard System: gestão completa para barbearias",
    ogDescription: "Agenda, clientes, equipe, caixa, comissões e financeiro em um só sistema. Licenças de 30, 90, 180 e 365 dias, pagamento único.",
    logo: { src: "logo.webp", w: 94, h: 36 },
    og: "og.png", ogW: 1200, ogH: 628,
    hero: {
      h1: "Sua barbearia em um só sistema.",
      lead: "Agenda, clientes, comissões, caixa, financeiro e emissão de nota fiscal em uma plataforma de gestão interna, pensada para o dia a dia da barbearia.",
      main: { src: "hero-financeiro.webp", w: 1400, h: 875, alt: "Tela de financeiro do Beard System no computador" },
      phone: { src: "hero-agenda.webp", w: 360, h: 779, alt: "Tela de agenda do Beard System no celular" }
    },
    problems: [
      ["Agenda espalhada", "Horários anotados em papel, no WhatsApp e na memória levam a encaixes duplicados e esquecimentos."],
      ["Caixa e comissão no improviso", "Sem registro organizado, fechar o caixa e calcular o que cada profissional recebe vira conta de fim de mês."],
      ["Pouca visão do negócio", "Receitas, valores a receber e histórico de clientes ficam difíceis de consultar quando estão em lugares diferentes."]
    ],
    featuresTitle: "Tudo o que sua barbearia precisa",
    featuresLead: "Ferramentas de gestão interna para o dono, os gerentes e a equipe.",
    features: [
      ["cal", "Agenda organizada", "Visualização diária e semanal por profissional, com horários, disponibilidade e remarcações ou cancelamentos feitos pela equipe."],
      ["user", "Clientes e histórico", "Cadastre seus clientes e consulte o histórico de atendimentos."],
      ["scissors", "Serviços, produtos e profissionais", "Cadastre serviços, produtos com controle de estoque e profissionais, e configure a disponibilidade de cada um."],
      ["card", "Caixa e pagamentos", "Controle as movimentações, registre recebimentos e pagamentos e faça o fechamento do caixa."],
      ["chart", "Controle financeiro", "Acompanhe receitas, valores recebidos e a receber, com gráficos e relatórios."],
      ["pct", "Comissões", "Acompanhe por profissional os valores gerados, pendentes e pagos."],
      ["card", "Emissão de nota fiscal", "Emita a nota fiscal dos atendimentos e vendas direto no sistema."],
      ["team", "Equipe e permissões", "Convide os usuários da barbearia e defina papéis e permissões de acesso para cada perfil."],
      ["mail", "Avisos por e-mail", "Se a barbearia habilitar, clientes com e-mail cadastrado podem receber avisos e lembretes informativos dos atendimentos."]
    ],
    screens: [
      ["agenda.webp", "Agenda", "Horários organizados por profissional."],
      ["clientes.webp", "Clientes", "Cadastro e histórico de atendimentos."],
      ["caixa.webp", "Caixa", "Movimentações, recebimentos e fechamento."],
      ["financeiro.webp", "Financeiro", "Receitas, gráficos e relatórios."],
      ["comissoes.webp", "Comissões", "Gerado, pendente e pago por profissional."],
      ["equipe.webp", "Equipe", "Usuários, convites e permissões."]
    ],
    screenW: 1000, screenH: 625,
    screensLead: "Telas reais do Beard System, no tema escuro.",
    pricingTitle: "Escolha a licença da sua barbearia",
    checkout: "https://pay.hotmart.com/M108332227C?off=",
    offers: ["v3744m8m", "266mk4ak", "6swonc53", "ohpz770b"],
    marketplaces: [
      ["Whop", "https://whop.com/lucksrei/beard-system-gestao-completa-para-barbearias"],
      ["Payhip", "https://payhip.com/b/zN4ko"],
      ["Mercado Livre (30 dias)", "https://produto.mercadolivre.com.br/MLB-7946300952"],
      ["Mercado Livre (90 dias)", "https://produto.mercadolivre.com.br/MLB-5517113181"],
      ["Mercado Livre (180 dias)", "https://produto.mercadolivre.com.br/MLB-5517140615"],
      ["Mercado Livre (365 dias)", "https://produto.mercadolivre.com.br/MLB-5517128969"]
    ],
    important: [
      "Produto digital, sem envio físico.",
      "Todas as licenças têm as mesmas funcionalidades; muda apenas o período de acesso.",
      "Cada barbearia possui seus próprios dados e usuários.",
      "O Beard é para a gestão interna da barbearia: o cliente final não usa o sistema nem cria conta.",
      "A compra não inclui código-fonte ou personalização exclusiva."
    ],
    accessWho: "a conta da sua barbearia",
    // wording for purchases made on Hotmart (automatic invite by e-mail, no promised time); the other platforms stay manual (altNote)
    flow: {
      pricingLead: "Todas as licenças têm as mesmas funcionalidades; muda apenas o período de uso. O pagamento é único, sem renovação automática, e o período começa na ativação do acesso ou, no máximo, 30 dias após a confirmação do pagamento.",
      pricingNote: "O pagamento é processado pela Hotmart. Depois da confirmação, você recebe por e-mail um convite individual para criar a sua própria senha e ativar o acesso.",
      s3: "Receba, no e-mail usado na compra, o convite individual de acesso.",
      s4: "Crie a sua própria senha pelo convite. Nós nunca enviamos senhas.",
      s5: "Entre no Beard System e comece a usar.",
      infoP: "O período de uso começa quando você ativa o acesso ou, no máximo, 30 dias depois da confirmação do pagamento, o que ocorrer primeiro, e nunca antes da aprovação. Os 30 dias são apenas o limite para o início da contagem: a duração do plano continua sendo a que você comprou. O convite chega depois da confirmação do pagamento; não prometemos um prazo exato.",
      altNote: "Nestas plataformas, a ativação é feita manualmente pela Lucksrei depois da confirmação e pode não ser imediata."
    },
    faq: [
      ...COMMON_FAQ_PAY,
      ["Como recebo meu acesso?", "Depois da confirmação do pagamento na Hotmart, você recebe, no e-mail usado na compra, um convite individual (uso único, válido por 7 dias) para criar a sua própria senha e ativar o acesso. Nós nunca enviamos senhas. O convite depende da confirmação do pagamento e da entrega do e-mail, por isso não prometemos um prazo exato. Em compras por outras plataformas (Whop, Payhip), a ativação é manual e pode não ser imediata."],
      ["Não recebi o e-mail do convite. O que faço?", "Confira as pastas de Spam e Lixo eletrônico. Se o convite expirou ou já foi usado, abra o Beard, na tela de entrada toque em “Ative sua conta” (ao lado de “Primeiro acesso?”), informe o e-mail da compra e toque em “Enviar e-mail de ativação”. Se ainda assim não chegar, fale com o suporte informando o e-mail e o número do pedido."],
      ["Já sou cliente e tenho conta. E se eu comprar de novo?", "Quando o e-mail da compra corresponde de forma inequívoca à conta da sua barbearia, o novo período pode ser associado automaticamente. Em situações ambíguas (por exemplo, e-mail diferente do cadastrado), a associação pode exigir revisão manual da nossa equipe, que confirma a sua identidade para proteger os dados e não é imediata. Compre com o mesmo e-mail da conta e, se precisar, fale com o suporte."],
      ["Os funcionários podem acessar?", "Sim. O proprietário convida os usuários da barbearia e define papéis e permissões de acesso para cada um."],
      ["Os clientes da barbearia precisam criar conta?", "Não. O Beard é um sistema de gestão interna: quem usa são o proprietário, administradores, gerentes e a equipe autorizada. O cliente pede o horário à barbearia e o profissional registra no sistema. Se a barbearia habilitar os avisos por e-mail e o cliente tiver e-mail cadastrado, ele pode receber avisos informativos."],
      ["Preciso instalar algo?", "Não. O acesso é pelo navegador, no computador, no tablet ou no celular. Os aplicativos do Beard na Google Play e na App Store também podem ser usados."],
      ["O que acontece quando a licença vence?", "Depois do vencimento há um período de tolerância, de 7 dias por padrão, em que você só consulta e exporta os dados (conforme as permissões do seu perfil), sem fazer alterações. Terminado esse prazo, o acesso é bloqueado. Os dados da barbearia não são apagados por causa do vencimento e, quando a licença é renovada, o acesso volta com os dados que já existiam. Para renovar, compre um novo período com o mesmo e-mail da conta. Se o e-mail for outro ou o novo período não aparecer, fale com o suporte informando o número do pedido e o e-mail da conta."],
      ...FAQ_END
    ]
  },
  {
    slug: "tech", theme: "tech", name: "Tech System",
    tagline: "Gestão completa para assistências técnicas",
    audience: "Assistências técnicas",
    appUrl: "https://tech.lucksrei.com",
    store: { android: "https://play.google.com/store/apps/details?id=com.lucksrei.tech_system", ios: "https://apps.apple.com/br/app/tech-system/id6836102371" },
    supportEmail: "tech@lucksrei.com",
    platforms: "Web, Android e iOS",
    title: "Tech System: sistema para assistência técnica com ordens de serviço, estoque e financeiro | Lucksrei Systems",
    description: "Software de gestão para assistência técnica: ordens de serviço, clientes e equipamentos, estoque de peças, agenda, financeiro e garantias. Licença de 30 a 365 dias, pagamento único, sem renovação automática.",
    ogTitle: "Tech System: gestão completa para assistências técnicas",
    ogDescription: "Ordens de serviço, clientes, estoque, agenda, financeiro e garantias em um só sistema. Licenças de 30, 90, 180 e 365 dias, pagamento único.",
    logo: { src: "logo.webp", w: 37, h: 44 },
    og: "og.png", ogW: 1200, ogH: 628,
    hero: {
      h1: "Sua assistência técnica em um só sistema.",
      lead: "Ordens de serviço, clientes e equipamentos, estoque de peças, agenda, financeiro e garantias em uma plataforma de gestão interna para a sua assistência.",
      main: { src: "hero.webp", w: 1400, h: 875, alt: "Tech System no computador e no celular: painel da assistência técnica e agenda" }
    },
    problems: [
      ["Ordens de serviço no papel", "Aparelhos recebidos, defeitos relatados e prazos anotados em papel ou no WhatsApp se perdem, e o cliente liga perguntando o status."],
      ["Peças sem controle", "Sem registro de entradas e saídas, a peça acaba na hora do reparo ou fica parada na gaveta sem ninguém saber."],
      ["Orçamento, garantia e pagamento soltos", "Sem histórico por equipamento, fica difícil provar o que foi feito, até quando vale a garantia e quanto ainda falta receber."]
    ],
    featuresTitle: "Tudo o que a sua assistência precisa",
    featuresLead: "Ferramentas de gestão interna para o dono, os técnicos e os atendentes.",
    features: [
      ["wrench", "Ordens de serviço", "Abertura rápida, acompanhamento por etapa do reparo e entregas organizadas, com status claros para toda a equipe."],
      ["user", "Clientes e equipamentos", "Cadastre clientes, identifique cada aparelho e consulte o histórico de serviços."],
      ["file", "Orçamentos e diagnósticos", "Registre o diagnóstico, monte o orçamento e gere orçamentos e comprovantes em PDF com os dados da sua assistência."],
      ["box", "Estoque de peças", "Controle peças, histórico de movimentações e alertas de estoque baixo."],
      ["cal", "Agenda e atendimentos", "Organize atendimentos, retiradas e entregas no dia a dia."],
      ["chart", "Financeiro", "Acompanhe pagamentos, pagamentos parciais, saldos pendentes e indicadores."],
      ["shield", "Garantias e histórico", "Prazos de garantia, retornos e histórico dos reparos em um só lugar."],
      ["team", "Equipe e permissões", "Cadastre os membros da assistência e defina responsabilidades e permissões por função."]
    ],
    screens: [
      ["visao-geral.webp", "Visão geral", "Painel da assistência no computador e no celular."],
      ["ordens.webp", "Ordens de serviço", "Cada reparo do recebimento à entrega."],
      ["nova-os.webp", "Nova OS", "Poucos campos para abrir e acompanhar a ordem."],
      ["clientes.webp", "Clientes e equipamentos", "Cadastro e histórico de ordens."],
      ["estoque.webp", "Estoque", "Peças, movimentações e estoque baixo."],
      ["agenda.webp", "Agenda", "Atendimentos, retiradas e entregas."],
      ["financeiro.webp", "Financeiro", "Pagamentos, saldos e recebimentos."],
      ["garantias.webp", "Garantias", "Prazo, cobertura e histórico do reparo."],
      ["equipe.webp", "Equipe e ajustes", "Permissões, dados da assistência e licença."]
    ],
    screenW: 1000, screenH: 1000,
    screensLead: "Imagens do Tech System no computador e no celular.",
    pricingTitle: "Escolha a licença da sua assistência",
    checkout: "https://pay.hotmart.com/G108540478S?off=",
    offers: ["9sd1hisj", "uw2vrhwa", "26y1jwtc", "tqbkw02l"],
    marketplaces: [
      ["Mercado Livre (30 dias)", "https://produto.mercadolivre.com.br/MLB-5572868101"],
      ["Mercado Livre (90 dias)", "https://produto.mercadolivre.com.br/MLB-5572925785"],
      ["Mercado Livre (180 dias)", "https://produto.mercadolivre.com.br/MLB-5572930309"],
      ["Mercado Livre (365 dias)", "https://produto.mercadolivre.com.br/MLB-8010015330"],
      ["Whop (30 dias)", "https://whop.com/checkout/plan_qoDZ4o0DdKsh6"],
      ["Whop (90 dias)", "https://whop.com/checkout/plan_vVAoLhq57CBI1"],
      ["Whop (180 dias)", "https://whop.com/checkout/plan_FSRshrHH4gpuD"],
      ["Whop (365 dias)", "https://whop.com/checkout/plan_pacc7EdLwdjzT"],
      ["Payhip (30 dias)", "https://payhip.com/b/dyo1w"],
      ["Payhip (90 dias)", "https://payhip.com/b/QLZcN"],
      ["Payhip (180 dias)", "https://payhip.com/b/Frd8J"],
      ["Payhip (365 dias)", "https://payhip.com/b/9CfJ5"]
    ],
    important: [
      "Produto digital, sem envio físico.",
      "Todas as licenças têm as mesmas funcionalidades; muda apenas o período de acesso.",
      "Cada assistência possui seus próprios dados e usuários.",
      "O Tech System é para a gestão interna da assistência: o cliente final não usa o sistema nem cria conta.",
      "A compra não inclui código-fonte ou personalização exclusiva."
    ],
    accessWho: "a conta da sua assistência",
    flow: {
      pricingLead: "Todas as licenças têm as mesmas funcionalidades; muda apenas o período de uso. O pagamento é único, sem renovação automática, e o período começa na ativação do acesso ou, no máximo, 30 dias após a confirmação do pagamento.",
      pricingNote: "O pagamento é processado pela Hotmart. Depois da confirmação, você recebe no e-mail da compra as instruções do primeiro acesso.",
      s3: "Receba, no e-mail usado na compra, as instruções do primeiro acesso.",
      s4: "Informe o e-mail, digite o código de 6 dígitos enviado a ele e crie a sua própria senha. Nós nunca enviamos senhas.",
      s5: "Entre no Tech System e comece a usar.",
      infoP: "O período de uso começa quando você ativa o acesso ou, no máximo, 30 dias depois da confirmação do pagamento, o que ocorrer primeiro, e nunca antes da aprovação. Os 30 dias são apenas o limite para o início da contagem: a duração do plano (30, 90, 180 ou 365 dias) não muda.",
      altNote: "Em cada plataforma a ativação segue o fluxo dela e pode não ser imediata. Use o mesmo e-mail da compra para acessar."
    },
    faq: [
      ["O que é o Tech System?", "É um sistema de gestão para assistências técnicas de celulares, notebooks, computadores, tablets e outros eletrônicos. Reúne ordens de serviço, clientes e equipamentos, estoque, agenda, financeiro, garantias, equipe e orçamentos em PDF."],
      ...COMMON_FAQ_PAY,
      ["Como recebo meu acesso?", "Depois da confirmação do pagamento, você recebe no e-mail usado na compra as instruções do primeiro acesso: informe o e-mail, digite o código de 6 dígitos enviado a ele e crie a sua própria senha. Nós nunca enviamos senhas."],
      ["Já sou cliente. Como renovo?", "Compre um novo plano usando o mesmo e-mail da conta; os dias restantes são mantidos."],
      ["Os funcionários podem acessar?", "Sim. A licença é por assistência e vale para toda a equipe cadastrada nela, com permissões por função."],
      ["Os clientes da assistência precisam criar conta?", "Não. O Tech System é de uso interno: quem usa são o proprietário e a equipe autorizada."],
      ["Preciso instalar algo?", "Não. O acesso é pelo navegador, no computador, no tablet ou no celular, em tech.lucksrei.com."],
      ["O que acontece quando a licença vence?", "Ao vencer, a assistência entra em um período somente leitura por alguns dias: dá para consultar, mas não registrar. Depois disso o acesso fica bloqueado até a renovação. Os dados não são apagados por vencimento."],
      ["Como funciona o reembolso?", "O reembolso segue as regras da plataforma em que você comprou (na Hotmart, o prazo para solicitação é de 7 dias) e os direitos previstos em lei, como o de desistência em compras feitas fora do estabelecimento (art. 49 do Código de Defesa do Consumidor). Veja os <a href=\"https://lucksrei.com/projects/tech/terms/\">Termos de Uso</a>."],
      ["Como falar com o suporte?", "Pelo e-mail <a href=\"mailto:tech@lucksrei.com\">tech@lucksrei.com</a>, informando o e-mail usado na compra em caso de dúvida de pagamento. Veja também a <a href=\"https://lucksrei.com/projects/tech/support/\">página de suporte</a>."]
    ]
  },
  {
    // pending: true = page is generated (noindex) but kept out of the catalog, nav and sitemap, and the plan buttons are not purchase links.
    // To go live: create the Hotmart product, then set checkout + offers (30/90/180/365, same order as PLANS), drop `pending`, and add the tests in tests/systems.test.js.
    slug: "pata", theme: "pata", name: "Pata System",
    tagline: "Gestão completa para pet shops",
    audience: "Pet shops e banho e tosa",
    store: { android: "https://play.google.com/store/apps/details?id=com.lucksrei.pata_system", ios: "https://apps.apple.com/br/app/pata-system/id6844302938" },
    supportEmail: "pata@lucksrei.com",
    platforms: "Web, Android e iPhone",
    title: "Pata System: sistema para pet shop com agenda, atendimentos, estoque e financeiro | Lucksrei Systems",
    description: "Software de gestão para pet shop e banho e tosa: agenda, atendimentos, clientes e pets, vendas, caixa, estoque e financeiro. Licença de 30 a 365 dias, pagamento único, sem renovação automática.",
    ogTitle: "Pata System: gestão completa para pet shops",
    ogDescription: "Agenda, atendimentos, pets, vendas, caixa, estoque e financeiro em um só sistema. Licenças de 30, 90, 180 e 365 dias, pagamento único.",
    logo: { src: "logo.webp", w: 190, h: 44 },
    og: "og.png", ogW: 1200, ogH: 628,
    hero: {
      h1: "Seu pet shop em um só sistema.",
      lead: "Agenda, atendimentos de banho e tosa, clientes e pets, vendas, estoque e financeiro em uma plataforma de gestão interna, pensada para o dia a dia do pet shop.",
      main: { src: "hero.webp", w: 1400, h: 875, alt: "Tela inicial do Pata System no computador" },
      phone: { src: "hero-phone.webp", w: 360, h: 779, alt: "Tela inicial do Pata System no celular" }
    },
    problems: [
      ["Agenda cheia de buracos", "Horários anotados no papel e no WhatsApp geram encaixes duplicados, pets esquecidos e a equipe sem saber quem chega agora."],
      ["Cuidados do pet na memória", "Alergias, comportamento e preferências de cada animal ficam na cabeça de quem atendeu da última vez."],
      ["Estoque e caixa sem controle", "Sem lotes, validade e fechamento de caixa organizados, falta produto, vence produto e a conta do mês não bate."]
    ],
    featuresTitle: "Tudo o que o seu pet shop precisa",
    featuresLead: "Ferramentas de gestão interna para o dono, a recepção, o caixa e os tosadores.",
    features: [
      ["cal", "Agenda por profissional", "Visão por dia e por semana, com horários, bloqueios e capacidade. Confirme, remarque ou cancele com motivo."],
      ["scissors", "Atendimentos do início ao fim", "Do check-in à entrega, com etapas e checklist, alertas de cuidados do pet e registro de quem retirou."],
      ["user", "Clientes e pets", "Ficha do tutor e de cada pet, com alergias, comportamento, preferências e histórico de atendimentos."],
      ["bag", "Vendas e caixa", "Venda no balcão, pagamento em dinheiro, Pix ou cartão, abertura e fechamento de caixa com conferência."],
      ["box", "Estoque com lotes e validade", "Controle de produtos, lotes, validade, entradas e saídas, com alertas de estoque baixo e vencendo."],
      ["chart", "Financeiro", "Contas a receber e a pagar, fluxo de caixa, visão por competência e por caixa, conciliação e comissões, com o recebido separado do que ainda está em aberto."],
      ["file", "Relatórios", "Vendas por período e outros relatórios de gestão, com exportação em CSV, XLSX e PDF."],
      ["team", "Equipe e permissões", "Convide os funcionários e defina o que cada função pode ver e fazer."]
    ],
    screens: [
      ["agenda.webp", "Agenda", "Horários organizados por dia e por profissional."],
      ["atendimentos.webp", "Atendimentos", "Cada banho e tosa, da chegada à entrega."],
      ["pets.webp", "Ficha do pet", "Cuidados, preferências e histórico do animal."],
      ["vendas.webp", "Vendas", "Venda no balcão com produtos e serviços."],
      ["estoque.webp", "Estoque", "Produtos, lotes, validade e alertas."],
      ["financeiro.webp", "Financeiro", "Caixa, valores a receber e a pagar."],
      ["relatorios.webp", "Relatórios", "Vendas por período, com exportação."],
      ["equipe.webp", "Equipe", "Funcionários, convites e permissões."]
    ],
    screenW: 1000, screenH: 625,
    screensLead: "Telas reais do Pata System, no tema escuro. Os nomes e valores exibidos são de demonstração.",
    pricingTitle: "Escolha a licença do seu pet shop",
    checkout: "https://pay.hotmart.com/T108849764Y?off=",
    offers: ["zvfz3lfs", "ns994f27", "ytt9uf3n", "1egl1j0e"],
    marketplaces: [
      ["Whop (30 dias)", "https://whop.com/checkout/plan_DkHHY24gefVzr"],
      ["Whop (90 dias)", "https://whop.com/checkout/plan_tBmEmIbM0V7HW"],
      ["Whop (180 dias)", "https://whop.com/checkout/plan_F6KIAc2L8qXz5"],
      ["Whop (365 dias)", "https://whop.com/checkout/plan_jfBCjlO6bkKbZ"],
      ["Payhip", "https://payhip.com/b/ryR3T"],
      ["Mercado Livre (30 dias)", "https://produto.mercadolivre.com.br/MLB-8181413334"],
      ["Mercado Livre (90 dias)", "https://produto.mercadolivre.com.br/MLB-8181402912"],
      ["Mercado Livre (180 dias)", "https://produto.mercadolivre.com.br/MLB-8181393902"],
      ["Mercado Livre (365 dias)", "https://produto.mercadolivre.com.br/MLB-8181433346"]
    ],
    important: [
      "Produto digital, sem envio físico.",
      "Todas as licenças têm as mesmas funcionalidades; muda apenas o período de acesso.",
      "Cada pet shop possui seus próprios dados e usuários.",
      "O Pata System é para a gestão interna do pet shop: o tutor do pet não usa o sistema nem cria conta.",
      "Os pagamentos de clientes são registrados manualmente no sistema; ele não cobra pelo cartão por você.",
      "A compra não inclui código-fonte ou personalização exclusiva."
    ],
    accessWho: "a conta do seu pet shop",
    faq: [
      ["O que é o Pata System?", "É um sistema de gestão para pet shops e banho e tosa. Reúne agenda, atendimentos, clientes e pets, serviços, vendas, caixa, estoque com lotes e validade, financeiro, relatórios, equipe e permissões."],
      ...COMMON_FAQ_PAY,
      ["Como recebo meu acesso?", "Depois da confirmação do pagamento, a Lucksrei cria a conta do seu pet shop e envia as instruções de acesso para o e-mail usado na compra. A ativação é manual e pode não ser imediata. Nós nunca enviamos senhas."],
      ["Os funcionários podem acessar?", "Sim. O proprietário convida os funcionários e define o que cada função pode ver e fazer. Não há cadastro público: cada pessoa entra com o código recebido no convite."],
      ["Os tutores dos pets precisam criar conta?", "Não. O Pata System é de uso interno: quem usa são o proprietário e a equipe autorizada."],
      ["Preciso instalar algo?", "Não é obrigatório: o acesso também é pelo navegador, em <a href=\"https://pata.lucksrei.com\">pata.lucksrei.com</a>. O aplicativo está na <a href=\"https://play.google.com/store/apps/details?id=com.lucksrei.pata_system\">Google Play</a> e na <a href=\"https://apps.apple.com/br/app/pata-system/id6844302938\">App Store</a>."],
      ["O sistema envia mensagens para os clientes?", "Não. Você pode ligar ou abrir o WhatsApp a partir da ficha do cliente, manualmente; o sistema não envia mensagens automáticas."],
      ["O que acontece quando a licença vence?", "Ao vencer, o acesso fica bloqueado até a renovação. Os dados não são apagados por causa do vencimento: ficam preservados até a renovação ou até um pedido de exclusão. Veja a <a href=\"https://lucksrei.com/projects/pata/licensing/\">página de licenciamento</a>."],
      ["Como funciona o reembolso?", "O reembolso segue as regras da plataforma em que você comprou e os direitos previstos em lei, como o de desistência em compras feitas fora do estabelecimento (art. 49 do Código de Defesa do Consumidor). Veja os <a href=\"https://lucksrei.com/projects/pata/terms/\">Termos de Uso</a>."],
      ["Como falar com o suporte?", "Pelo e-mail <a href=\"mailto:pata@lucksrei.com\">pata@lucksrei.com</a>. Veja também a <a href=\"https://lucksrei.com/projects/pata/support/\">página de suporte</a>."]
    ]
  }
];

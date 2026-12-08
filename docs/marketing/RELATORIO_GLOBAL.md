# Lucksrei Systems — Relatório global de marketing

Atualizado: 08/12/2026. Estado: **rascunhos prontos, nada ativo, nenhum gasto novo**. Sem credenciais neste arquivo.

## 1. Orçamento (teto global R$ 500, rateio por produto; vale para investimentos futuros salvo alteração expressa do dono)
| Produto | % | R$ | Plataforma | Consumido | Saldo | Resultado | CAC | Receita | ROI |
|---|---|---|---|---|---|---|---|---|---|
| AprovAura | 70 | 350 (210 validação + 70 otimização + 70 reserva) | Meta | 0 | 350 | — | — | — | — |
| Beard System | 10 | 50 | Meta (Instagram) | 0 | 50 | — | — | — | — |
| Tech System | 10 | 50 | Meta (Google só em 2ª rodada, ver PESQUISA_CONCORRENTES_PALAVRAS_CHAVE.md) | 0 | 50 | — | — | — | — |
| Pata System | 10 | 50 | Meta (Instagram + Facebook) | 0 | 50 | — | — | — | — |
"—" = sem dado (não é zero). Gastos antigos fora desta conta: Beard R$ 80,23 e StockPort R$ 19,23 (testes pausados de nov/2026, conta Lucksrei Systems — Ads) e R$ 105 em Google (`bd-search1`, nov/2026). Verba de um produto nunca migra para outro automaticamente.

## 2. Rascunhos na Meta (conta `1513829440556808` Lucksrei Systems — Ads, 12–20/01/2027 provisório, Brasil, tráfego/cliques no link)
| Produto | Campanha | Conjunto | Verba | Anúncio | Destino |
|---|---|---|---|---|---|
| AprovAura | 52597199475100 `apv01` | as01 52597201052500 (16–24, A+A desligado); as02 52597201055100 (25–45) | R$ 210 (fase 1; ajustado de 350) | **sem anúncios** | Play com referrer UTM (+ App Store/web quando apropriado) |
| Beard | 52597202549300 `bd01` | 52597202577100 (25–55) | R$ 50 | 52597209912500 `bd01-cr01` | https://sistemas.lucksrei.com/beard/ |
| Tech | 52597202555500 `tc01` | 52597202578300 (25–55) | R$ 50 | 52597209936500 `tc01-cr01` | https://sistemas.lucksrei.com/tech/ |
| Pata | 52597202557500 `pt01` | 52597202580900 (25–55) | R$ 50 | 52597209962500 `pt01-cr01` | https://sistemas.lucksrei.com/pata/ |
Criativo atual dos 3 sistemas: imagem OG oficial de cada página (1200x628), texto só com funcionalidades reais, sem preço-promessa/depoimento. UTM por anúncio: `utm_source=meta&utm_medium=paid&utm_campaign=<bd01|tc01|pt01>&utm_content=cr01`. A reserva AprovAura (R$ 70) e a otimização (R$ 70) ficam fora do rascunho até autorização.

## 3. Auditoria
- Beard e Tech: páginas e 8 checkouts Hotmart validados em 08/12 (preços 29,90/79,90/149,90/269,90).
- Pata: página no ar mas **em pré-venda** (noindex, botões "Quero ser avisado"); produto Hotmart 9185294 em rascunho (4 ofertas, PDF, página de vendas externa já configurados, falta "Finalizar cadastro" e aprovação).
- Mensuração dos sistemas: GA4 e Pixel só após "Aceitar"; contador agregado sem cookies em D1 (`/m`). **Lacuna corrigida no código local (não implantada):** o contador só aceitava o produto `beard` e as campanhas `bd-teste1/bd-search1`; agora aceita `tech`, `pata` e as campanhas `bd01/tc01/pt01` e anúncios `cr01..cr03`. Sem implantar, visitas de Tech/Pata ficariam sem registro e as campanhas novas apareceriam como "other".
- Receita dos sistemas só vem da Hotmart (transação aprovada); o site registra interações, nunca conversão.
- AprovAura: ver `aura/docs/marketing/OPERACAO_AQUISICAO_R500.md` (assinantes pagos ainda não atribuíveis até AAB com marcos + migration `0400`).

## 4. Estado e bloqueios (atualizado 08/12, decisões do dono incorporadas)
Decisões vigentes: AprovAura -> Google Play/App Store/web, sem Hotmart/marketplaces. Beard/Tech/Pata -> anúncios SÓ para sistemas.lucksrei.com/<produto>/ (nunca direto à Hotmart; Hotmart segue como cobrança). Pages: AprovAura e Beard próprias; Tech e Pata usam "Lucksrei". Todos em Meta na 1ª rodada. Nada ativado, nenhum gasto. Datas 12–20/01/2027 provisórias.
Concluído: mensuração corrigida e implantada (tech/pata/bd01/tc01/pt01/cr01-03 reconhecidos; validado em produção por POST /m: visita por produto, campanha, criativo, origem, referrer e clique de checkout; navegador embutido do Claude é filtrado como bot de propósito); migrations AprovAura `0300` (cron 180 dias) e `0400` (marcos paywall/assinatura) aplicadas em produção após ensaio com rollback e validadas (constraint, view, cron, RPC); commits e push; pesquisa de concorrentes/palavras-chave em PESQUISA_CONCORRENTES_PALAVRAS_CHAVE.md; conta Systems: ativa, com forma de pagamento, gasto histórico R$ 99,46 (a API não mostra saldo/limite pré-pago; conferir em Faturamento).
Bloqueios que dependem do dono:
1. **Hotmart (resolvido 08/12):** Pata aprovado; checkouts ligados e publicados (Worker a2738b43; 4 ofertas 29,90/79,90/149,90/269,90 validadas; página indexável, no catálogo e no sitemap). Compra de teste não feita (só abertura dos checkouts). Anúncio pago do Pata só depende de artes oficiais e da sua ativação.
2. **AprovAura:** o AAB 1.4.0 com marcos de funil precisa ser refeito e publicado na Play (decisão de gerar/publicar AAB é sua); sem ele, assinantes não são atribuíveis. Artes oficiais cr01–cr04 com UI real ainda a produzir.
3. **Ativação** de qualquer campanha e a data de lançamento: só após criativos oficiais, mensuração e fluxos comerciais validados.
Anúncios atuais usam a imagem OG provisória; trocar por artes oficiais antes de ativar.

## 5. Histórico de alterações
- 08/12: rateio 70/10/10/10 definido pelo dono; AprovAura campanha 350 → 210 (fase 1); anúncios cr01 criados em rascunho para Beard, Tech e Pata; landing Pata publicada em pré-venda; produto Hotmart Pata em rascunho; ajuste local de mensuração (não implantado).
- 08/12 (decisões): mensuração implantada (Worker de90cd5b) e validada; commits e8bc0d6/38b2a67/c262766 no main; migrations Aura 0300/0400 aplicadas; teto AprovAura R$350 = 210/70/70; Hotmart travada por login expirado.

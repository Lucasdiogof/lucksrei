# Lucksrei Systems — Relatório global de marketing

Atualizado: 08/12/2026. Estado: **rascunhos prontos, nada ativo, nenhum gasto novo**. Sem credenciais neste arquivo.

## 1. Orçamento (teto global R$ 500, rateio por produto; vale para investimentos futuros salvo alteração expressa do dono)
| Produto | % | R$ | Plataforma | Consumido | Saldo | Resultado | CAC | Receita | ROI |
|---|---|---|---|---|---|---|---|---|---|
| AprovAura | 70 | 350 (112 ENEM + 98 concursos + 70 otimização + 70 reserva) | Meta | 0 | 350 | — | — | — | — |
| Beard System | 10 | 50 | Meta (Instagram) | 0 | 50 | — | — | — | — |
| Tech System | 10 | 50 | a decidir (Google pesquisa x Meta) | 0 | 50 | — | — | — | — |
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

## 4. Bloqueios que dependem do dono
1. **Hotmart x "não usar marketplaces":** as páginas de Beard/Tech/Pata terminam em checkout Hotmart. Confirmar que a regra vale só para anúncios (não para o checkout da página). Se valer para o checkout, falta outro meio de cobrança.
2. **Pata:** anúncio para `/pata/` hoje leva a lista de espera. Autorizar "Finalizar cadastro" da Hotmart e, após aprovação, ligar os checkouts (e republicar).
3. **Pages:** só existe Page do Beard e da AprovAura; Tech e Pata usam a Page "Lucksrei" no rascunho. Criar Pages próprias ou aceitar.
4. **Caixa/pagamento:** R$ 500 pré-pagos na conta Systems (pelo que consta; conferir no Faturamento); conta AprovAura — Ads sem pagamento (AprovAura está no guarda-chuva Systems).
5. **AprovAura:** artes novas (cr01–cr04) e anúncios; AAB 1.4.0 com marcos de funil e migrations `0300`/`0400`; menores de idade (16–24) exigem texto adequado.
6. **Tech — Google x Meta:** não há dados de palavra-chave nesta rodada; decidir entre testar pesquisa Google (R$ 50, intenção de busca) ou Meta. O CLAUDE.md do Tech proíbe tráfego pago sem autorização expressa; esta instrução é considerada preparação em rascunho, ativação só com ok final.
7. Implantar o ajuste de mensuração (deploy do Worker) e commitar as mudanças locais do repositório `lucksrei`.

## 5. Histórico de alterações
- 08/12: rateio 70/10/10/10 definido pelo dono; AprovAura campanha 350 → 210 (fase 1); anúncios cr01 criados em rascunho para Beard, Tech e Pata; landing Pata publicada em pré-venda; produto Hotmart Pata em rascunho; ajuste local de mensuração (não implantado).

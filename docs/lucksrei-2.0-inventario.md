# Lucksrei 2.0 — inventário e fonte de verdade da atualização

Auditoria de 16/12/2026 (somente leitura nos repositórios locais e consultas HTTP públicas). Nada aqui contém credenciais, IDs de projeto ou dados de usuários. Números sempre com data e fonte; o que não pôde ser confirmado está em **Pendências**.

## Classificação e status

| Projeto | Classe | Publicação (verificada em 16/12) | No site |
| --- | --- | --- | --- |
| Fan Hub | próprio, plataforma white label | 4 demos web independentes (Goiás, Vila Nova, Bragantino, Novorizontino); sem lojas | `/projects/fan-hub/` reescrito |
| AprovAura | próprio | Play, App Store e web | `/projects/aura/` reescrito |
| Beard System | próprio, sistema de gestão | App Store (1.0.1) e Play; web | já publicado (`/beard/`, systems) |
| Tech System | próprio, sistema de gestão | Play e App Store (1.0.0); web | já publicado (`/tech/`, systems) |
| Pata System | próprio, sistema de gestão | Play em revisão (AAB enviado 07/12); sem iOS | já publicado (systems) |
| TabelaFone | profissional (empresa) | Play e App Store | **sem case novo** (ver pendências) |
| Jardim Feliz | próprio | Play, App Store (25/11) e web | botões de loja adicionados |
| BusãoGyn | próprio | Play, App Store e web | case existente já correto |
| La Pelve | próprio | Play, App Store, web | case existente já correto |
| OrbiJob, Match Queue, Bebômetro | próprios | Play, App Store e web | cases existentes |
| StockPort | retirado do mercado em 11/2026 | domínio inativo | **não exibido** (teste `stockport-visibility`) |
| Nu Cofre | ferramenta pessoal privada | só web privado | **não divulgar** |
| lucksrei-app-factory / web-template | ferramentas internas | privadas | não divulgadas como produto |

## Indicadores publicados e fontes

| Valor | Onde | Fonte e data |
| --- | --- | --- |
| 578 perguntas de quiz ativas; 3.852 partidas no Passaporte; 170 estádios (demo Goiás) | Fan Hub | inventário somente leitura do banco da demo, 03/12/2026 (`docs/goias/inventario-final-pos-lote14.md` do repo do Fan Hub) |
| 2.900 testes Flutter + 395 de backend | Fan Hub | matriz de homologação de 07/12/2026 |
| 103 migrations SQL; 4 projetos Supabase | Fan Hub | contagem no repo em 16/12/2026 |
| 16.577 questões servíveis; 998 nós; 82 matérias | AprovAura | leitura de produção de 12/12/2026 (preflight 1.6.0), soma das estatísticas por nó; exclui ocultas, staging e candidatas |

Regra: indicador novo só entra com fonte e data. Os cabeçalhos dos blocos "Indicadores verificáveis" repetem a data no próprio texto.

## O que NÃO foi publicado (e por quê)

- AprovAura: "questões oficiais" (o acervo é predominantemente autoral), áudio/TTS (não existe), Stripe (não existe; pagamentos são Play Billing, StoreKit e Mercado Pago), fichas, trilhas e flashcards como "disponíveis" (0 publicados em 12/12), número de flashcards, o nome da operação interna de conteúdo.
- Beard: módulo fiscal (implementado, mas desligado; sem emissão em produção). Pata/Tech: sem fiscal.
- Fan Hub: loja, ingressos e sócio-torcedor são demonstração (sem gateway nem integração oficial); nenhuma alegação de parceria com clubes; link da demo do Novorizontino (noindex, sem proteção) não é divulgado.
- Jardim Feliz: comunidade/feed/moderação desligados em produção (declarado no case); taxa de acerto da identificação.
- BusãoGyn: planejador de trajetos e onboarding novo existem só na branch `feat/onboarding-planner` (sem licença de dados da CMTC); não alegar offline.
- Match Queue: não destacar catálogo de cartas nem preços de mercado (fontes de terceiros).
- TabelaFone: dados e módulos confidenciais da empresa.

## Pendências que dependem do dono

1. **Números novos**: o checkpoint de AprovAura ("mais de 19 mil questões", 4.884 flashcards) é posterior à última leitura documentada; é preciso uma leitura de produção com data para atualizar `aprovaura.metrics.*`.
2. Premium e correção de redação por IA estão ativos hoje? (docs registram modelo comercial e IA desligados em 11/2026).
3. Fan Hub: nome público do Novorizontino ("FURIA" no app, "Grêmio" nas partidas); uso de escudos e fotos sem contrato; divulgar o domínio do Novorizontino; números atuais de Vila Nova, Bragantino e Novorizontino; logo do Fan Hub (hoje o logo do catálogo ainda é o do Goiás).
4. TabelaFone: aval do empregador para um case; confirmar versão publicada e a contribuição (git: ~19% dos commits, 10/2026–12/2026).
5. Pata no Play (aprovado?), Beard 1.5.x nas lojas, Jano (não listado, existe).
6. Capturas: AprovAura (identidade nova, 3 idiomas), Tech, Fan Hub por clube/idioma, Jardim Feliz iOS reais (as pastas atuais são mockups), BusãoGyn onboarding novo (só após merge).
7. Métricas da home (30+ apps, 2M+ downloads, 100k+ avaliações): são acumulados de apps em que trabalhei, não confirmados nesta auditoria.
8. READMEs desatualizados nos repositórios dos apps (dizem "não está no Play").
9. Reserva System: não existe em nenhum repositório local.

## Como atualizar daqui para frente

- Catálogo de apps: `assets/js/apps-data.js` (um registro por app; `tests/apps-data.test.js` confere os totais).
- Textos: `assets/i18n/{en,pt-BR,es}.js`; `tests/i18n.test.js` confere paridade e chaves usadas.
- Capturas das demos do Fan Hub: `assets/img/fan-hub/clubs/*.webp` (recorte do topo + acesso rápido da home web de cada demo, 780×590, tema escuro).
- Contato: `?topic=fan-hub` ou `?topic=systems` pré-seleciona o assunto do formulário.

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

## Indicadores: números exatos (internos) e o que o site publica

Regra: o site mostra números comerciais arredondados; os valores exatos ficam só aqui, com fonte e data.

**AprovAura** — consulta direta de produção (Supabase) em **16/12/2026, 01h57 BRT**, feita pelo ChatGPT (fornecida pelo dono; não verificada de forma independente nesta auditoria). Fontes: `servable_questions`, `questions`, `flashcards`, `theory_sheets`, `learning_tracks`, `question_provenance` e tabelas de tradução.

| Exato (interno) | Publicado no site |
| --- | --- |
| 19.217 questões servíveis (100% com explicação); 19.661 brutas (**não divulgar como disponíveis**) | "19 mil+ questões" (passar a "20 mil+" ao atingir a marca) |
| 4.884 flashcards publicados, todos com traduções EN/ES aprovadas | "4.800+ flashcards" |
| 963 fichas teóricas publicadas | "950+ fichas teóricas" |
| 52 trilhas publicadas | "50+ trilhas de aprendizagem" |
| 16.577 questões traduzidas para EN e para ES | "3 idiomas" |
| Origem: 8.632 oficiais autorizadas; 6.800 autorais; 1.202 autorais baseadas em referências; 2.583 sem origem registrada | só "questões de provas oficiais anteriores e questões autorais" (sem proporções; nunca "todas oficiais") |
| Config comercial: enforcement ligado, emergência desligada, teste de 72 h, limite diário de redação = 3 | preço/teste de 72 h (já publicados); o limite diário **não** é citado |
| IA: Groq (prioridade 1) e Cloudflare (prioridade 2) habilitados; Google desabilitado; última correção de redação em 10/12/2026 | "Groq, com Cloudflare Workers AI como alternativa" |

**Fan Hub** — consulta direta ao Supabase do Vila Nova em **16/12/2026** (fonte: ChatGPT; tabelas `passport_matches`, `quiz_questions`, `people`):

| Exato (interno) | Publicado no site |
| --- | --- |
| 2.836 partidas no Passaporte; 1.684 com estádio vinculado; 130 estádios distintos | "2.800+ partidas", "130 estádios vinculados" |
| 654 perguntas ativas no quiz; 304 identidades históricas | "650+ perguntas de quiz", "300+ identidades históricas" |
| 2.900 testes Flutter + 395 de backend (matriz de 07/12/2026); 103 migrations; 4 projetos Supabase | "3.000+ testes automatizados", "4 projetos Supabase independentes" |

Valores anteriores do Goiás (inventário de 03/12/2026: 578 quiz, 3.852 partidas, 170 estádios) deixaram de ser publicados.

## O que NÃO foi publicado (e por quê)

- AprovAura: "todas as questões são oficiais", número bruto de questões, distribuição de origem, áudio/TTS (não existe), Stripe (não existe; pagamentos são Play Billing, StoreKit e Mercado Pago), limite diário de redação, o nome da operação interna de conteúdo. **Conflito a resolver:** os Termos publicados dizem "não há limite diário por usuário" e a configuração atual tem limite de 3 por dia (também em `/projects/aura/about/`); não alterei textos legais.
- Beard: módulo fiscal (implementado, mas desligado; sem emissão em produção). Pata/Tech: sem fiscal.
- Fan Hub: loja, ingressos e sócio-torcedor são demonstração (sem gateway nem integração oficial); nenhuma alegação de parceria com clubes; link da demo do Novorizontino (noindex, sem proteção) não é divulgado.
- Jardim Feliz: comunidade/feed/moderação desligados em produção (declarado no case); taxa de acerto da identificação.
- BusãoGyn: planejador de trajetos e onboarding novo existem só na branch `feat/onboarding-planner` (sem licença de dados da CMTC); não alegar offline.
- Match Queue: não destacar catálogo de cartas nem preços de mercado (fontes de terceiros).
- TabelaFone: dados e módulos confidenciais da empresa.

## Pendências que dependem do dono

1. ~~Versão do AprovAura~~ **Confirmado em 16/12/2026**: o build 1.6.0 (versionCode 20) no emulador exibe trilhas de estudo, fichas teóricas, flashcards por matéria/tópico, revisão de erros e simulados, sem blocos extras. Não confirma a versão publicada nas lojas (o emulador roda um build local).
2. Alinhar Termos e página `about` do AprovAura com o limite diário de redação (3).
3. Fan Hub: nome público do Novorizontino ("FURIA" no app, "Grêmio" nas partidas); uso de escudos e fotos sem contrato; divulgar o domínio do Novorizontino; números atuais de Vila Nova, Bragantino e Novorizontino; logotipo próprio do Fan Hub (provisório: marca tipográfica neutra em `assets/img/apps/fan-hub.webp`); os vídeos em loop do case e da home ainda mostram a demo do Goiás.
4. TabelaFone: aval do empregador para um case; confirmar versão publicada e a contribuição (git: ~19% dos commits, 10/2026–12/2026).
5. Pata no Play (aprovado?), Beard 1.5.x nas lojas, Jano (não listado, existe).
6. Capturas: Tech segue com arte de marketing (conta de teste sem dados; decisão do dono em 16/12: manter); Beard e Pata têm capturas reais em tema escuro (refazer no claro exige base de demonstração com dados); Jardim Feliz iOS reais (as pastas atuais são mockups); BusãoGyn onboarding novo (só após merge). Fan Hub: telas do Goiás atualizadas e faixa dos outros 3 clubes (home e Arena) nos 3 idiomas; demais telas antigas do iPhone (08/10) permanecem.
7. Métricas da home (30+ apps, 2M+ downloads, 100k+ avaliações): são acumulados de apps em que trabalhei, não confirmados nesta auditoria.
8. READMEs desatualizados nos repositórios dos apps (dizem "não está no Play").
9. Reserva System: não existe em nenhum repositório local.
10. ~~Match Queue~~ **Resolvido em 16/12/2026**: catálogo de cartas e preços do Market removidos do case (passo 4 agora é "Guias do jogo"); os arquivos das telas seguem no repositório.
11. Capturas que exigem login (Arena, Passaporte, Quiz e Ranking nas demos do Fan Hub; todas as telas autenticadas do AprovAura, incluindo trilhas, fichas e flashcards; Tech e Beard atuais): conta de demonstração autorizada.

## Como atualizar daqui para frente

- Catálogo de apps: `assets/js/apps-data.js` (um registro por app; `tests/apps-data.test.js` confere os totais).
- Textos: `assets/i18n/{en,pt-BR,es}.js`; `tests/i18n.test.js` confere paridade e chaves usadas.
- Capturas das demos do Fan Hub: `assets/img/fan-hub/clubs/*.webp` (recorte do topo + acesso rápido da home web de cada demo, 780×590, tema escuro).
- Contato: `?topic=fan-hub` ou `?topic=systems` pré-seleciona o assunto do formulário.

## Atualizações de 16/12/2026 (fim da rodada)

- Página de apps: Pata System adicionado em Lucksrei Systems (só Android; Play respondendo 200); "Ver página do produto" para Beard e Pata. A página de vendas do Pata segue marcada como pendente (sem produto Hotmart).
- Jardim Feliz: Android, iOS e Web na página de apps e no case.
- Capturas: preferência do dono de usar sempre o tema claro.

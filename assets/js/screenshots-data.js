/* Lucksrei — manifesto de screenshots localizadas.
 *
 * Arquivo de cada slot por idioma:
 *   /assets/img/<dir>/screens/<locale>/<slot>.webp      (locale: pt-BR | en | es)
 *
 * Para publicar uma versão em outro idioma: coloque o arquivo na pasta correspondente e
 * acrescente o locale em "locales" do slot (e as medidas em "dims", para evitar layout shift).
 * Textos (alt, título, legenda) ficam em assets/i18n/<locale>.js → shots.<projeto>.<slot>.{alt,title,caption}.
 *
 * Regra: um slot só é exibido nos locales listados. Nunca há imagem de outro idioma como fallback.
 * Slots sem "locales" para o idioma atual simplesmente não são renderizados.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.LucksreiShots = api;
})(typeof window !== "undefined" ? window : this, function () {
  "use strict";

  var LOCALES = ["pt-BR", "en", "es"];
  var BASE = "/assets/img";
  var DATA = 
{
  "fanhubclubs": {
    "dir": "fan-hub-clubs",
    "slots": {
      "vilanova-home": { "locales": ["pt-BR","en","es"], "dims": { "pt-BR": [738,1640], "en": [738,1640], "es": [738,1640] } },
      "vilanova-arena": { "locales": ["pt-BR","en","es"], "dims": { "pt-BR": [738,1640], "en": [738,1640], "es": [738,1640] } },
      "bragantino-home": { "locales": ["pt-BR","en","es"], "dims": { "pt-BR": [738,1640], "en": [738,1640], "es": [738,1640] } },
      "bragantino-arena": { "locales": ["pt-BR","en","es"], "dims": { "pt-BR": [738,1640], "en": [738,1640], "es": [738,1640] } },
      "novorizontino-home": { "locales": ["pt-BR","en","es"], "dims": { "pt-BR": [738,1640], "en": [738,1640], "es": [738,1640] } },
      "novorizontino-arena": { "locales": ["pt-BR","en","es"], "dims": { "pt-BR": [738,1640], "en": [738,1640], "es": [738,1640] } },
      "vilanova-ranking": { "locales": ["pt-BR","en","es"], "dims": { "pt-BR": [738,1640], "en": [738,1640], "es": [738,1640] } },
      "vilanova-squad": { "locales": ["pt-BR","en","es"], "dims": { "pt-BR": [738,1640], "en": [738,1640], "es": [738,1640] } },
      "vilanova-competitions": { "locales": ["pt-BR","en","es"], "dims": { "pt-BR": [738,1640], "en": [738,1640], "es": [738,1640] } },
      "vilanova-passport": { "locales": ["pt-BR","en","es"], "dims": { "pt-BR": [738,1640], "en": [738,1640], "es": [738,1640] } },
      "vilanova-matches": { "locales": ["pt-BR","en","es"], "dims": { "pt-BR": [738,1640], "en": [738,1640], "es": [738,1640] } },
      "bragantino-ranking": { "locales": ["pt-BR","en","es"], "dims": { "pt-BR": [738,1640], "en": [738,1640], "es": [738,1640] } },
      "bragantino-squad": { "locales": ["pt-BR","en","es"], "dims": { "pt-BR": [738,1640], "en": [738,1640], "es": [738,1640] } },
      "bragantino-competitions": { "locales": ["pt-BR","en","es"], "dims": { "pt-BR": [738,1640], "en": [738,1640], "es": [738,1640] } },
      "bragantino-passport": { "locales": ["pt-BR","en","es"], "dims": { "pt-BR": [738,1640], "en": [738,1640], "es": [738,1640] } },
      "bragantino-matches": { "locales": ["pt-BR","en","es"], "dims": { "pt-BR": [738,1640], "en": [738,1640], "es": [738,1640] } },
      "novorizontino-ranking": { "locales": ["pt-BR","en","es"], "dims": { "pt-BR": [738,1640], "en": [738,1640], "es": [738,1640] } },
      "novorizontino-squad": { "locales": ["pt-BR","en","es"], "dims": { "pt-BR": [738,1640], "en": [738,1640], "es": [738,1640] } },
      "novorizontino-competitions": { "locales": ["pt-BR","en","es"], "dims": { "pt-BR": [738,1640], "en": [738,1640], "es": [738,1640] } },
      "novorizontino-passport": { "locales": ["pt-BR","en","es"], "dims": { "pt-BR": [738,1640], "en": [738,1640], "es": [738,1640] } },
      "novorizontino-matches": { "locales": ["pt-BR","en","es"], "dims": { "pt-BR": [738,1640], "en": [738,1640], "es": [738,1640] } }
    },
    "blocks": {}
  },
  "fanhub": {
    "dir": "fan-hub",
    "slots": {
      "home": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [738, 1640],
          "en": [738, 1640],
          "es": [738, 1640]
        }
      },
      "calendar": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1600
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            738,
            1600
          ]
        }
      },
      "club": {
        "locales": [
          "pt-BR",
          "es",
          "en"
        ],
        "dims": {
          "pt-BR": [
            738,
            1600
          ],
          "es": [
            738,
            1600
          ],
          "en": [
            738,
            1600
          ]
        }
      },
      "anthem": {
        "locales": [
          "pt-BR",
          "es",
          "en"
        ],
        "dims": {
          "pt-BR": [
            738,
            1600
          ],
          "es": [
            738,
            1600
          ],
          "en": [
            738,
            1600
          ]
        }
      },
      "matches": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [738, 1640],
          "en": [738, 1640],
          "es": [738, 1640]
        }
      },
      "standings": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            738,
            1600
          ]
        }
      },
      "socio": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            738,
            1600
          ]
        }
      },
      "store": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            738,
            1600
          ]
        }
      },
      "guess-shirt": {
        "locales": [
          "pt-BR",
          "es",
          "en"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "es": [
            738,
            1600
          ],
          "en": [
            738,
            1600
          ]
        }
      },
      "guess-player": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            738,
            1600
          ]
        }
      },
      "identity-quiz": {
        "locales": [
          "pt-BR",
          "es",
          "en"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "es": [
            738,
            1600
          ],
          "en": [
            738,
            1600
          ]
        }
      },
      "identity-result": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            738,
            1600
          ]
        }
      },
      "club-home": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            738,
            1600
          ]
        }
      },
      "titles": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            738,
            1600
          ]
        }
      },
      "board": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            738,
            1600
          ]
        }
      },
      "idols": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            738,
            1600
          ]
        }
      },
      "squad": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [738, 1640],
          "en": [738, 1640],
          "es": [738, 1640]
        }
      },
      "player": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            738,
            1600
          ]
        }
      },
      "transparency": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            738,
            1600
          ]
        }
      },
      "songs": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            738,
            1600
          ]
        }
      },
      "document": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            738,
            1600
          ]
        }
      },
      "partners": {
        "locales": [
          "pt-BR",
          "es",
          "en"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "es": [
            738,
            1600
          ],
          "en": [
            738,
            1600
          ]
        }
      },
      "media": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            738,
            1600
          ]
        }
      },
      "tickets": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            738,
            1600
          ]
        }
      },
      "ticket-sectors": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            738,
            1600
          ]
        }
      },
      "purchase": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            738,
            1600
          ]
        }
      },
      "purchased": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            738,
            1600
          ]
        }
      },
      "my-tickets": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            738,
            1600
          ]
        }
      },
      "ticket": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            738,
            1600
          ]
        }
      },
      "member-signup": {
        "locales": [
          "pt-BR",
          "es",
          "en"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "es": [
            738,
            1600
          ],
          "en": [
            738,
            1600
          ]
        }
      },
      "arena": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [738, 1640],
          "en": [738, 1640],
          "es": [738, 1640]
        }
      },
      "challenges": {
        "locales": [
          "pt-BR",
          "es",
          "en"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "es": [
            738,
            1600
          ],
          "en": [
            738,
            1600
          ]
        }
      },
      "crowd": {
        "locales": [
          "pt-BR",
          "es",
          "en"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "es": [
            738,
            1600
          ],
          "en": [
            590,
            1280
          ]
        }
      },
      "pitch": {
        "locales": [
          "pt-BR",
          "es",
          "en"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "es": [
            738,
            1600
          ],
          "en": [
            590,
            1280
          ]
        }
      },
      "guess-lineup": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            738,
            1600
          ]
        }
      },
      "who-wore": {
        "locales": [
          "pt-BR",
          "es",
          "en"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "es": [
            738,
            1600
          ],
          "en": [
            738,
            1600
          ]
        }
      },
      "who-wore-hit": {
        "locales": [
          "pt-BR",
          "es",
          "en"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "es": [
            738,
            1600
          ],
          "en": [
            738,
            1600
          ]
        }
      },
      "passport": {
        "locales": [
          "pt-BR",
          "es",
          "en"
        ],
        "dims": {
          "pt-BR": [738, 1640],
          "en": [738, 1640],
          "es": [738, 1640]
        }
      },
      "trajectory": {
        "locales": [
          "pt-BR",
          "es",
          "en"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ],
          "es": [
            738,
            1600
          ],
          "en": [
            738,
            1600
          ]
        }
      },
      "ranking": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [738, 1640],
          "en": [738, 1640],
          "es": [738, 1640]
        }
      },
      "other-competitions": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [738, 1640],
          "en": [738, 1640],
          "es": [738, 1640]
        }
      },
      "socio-plan": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "store-category": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "store-product": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "media-news": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "media-youtube": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "media-x": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "news-article": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "login": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "signup": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "history": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "idol-detail": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      }
    },
    "blocks": {
      "j1": [
        "login",
        "signup",
        "home"
      ],
      "j2": [
        "matches",
        "calendar",
        "standings",
        "other-competitions"
      ],
      "j3": [
        "club-home",
        "club",
        "history",
        "titles",
        "board",
        "idols",
        "idol-detail",
        "squad",
        "player",
        "songs",
        "anthem",
        "transparency",
        "document",
        "partners",
        "media",
        "media-news",
        "media-youtube",
        "media-x",
        "news-article"
      ],
      "j4": [
        "socio",
        "socio-plan",
        "member-signup",
        "tickets",
        "ticket-sectors",
        "purchase",
        "purchased",
        "my-tickets",
        "ticket",
        "store",
        "store-category",
        "store-product"
      ],
      "j5": [
        "arena",
        "challenges",
        "guess-lineup",
        "guess-shirt",
        "guess-player",
        "who-wore",
        "who-wore-hit",
        "identity-quiz",
        "identity-result",
        "crowd",
        "pitch",
        "passport",
        "trajectory",
        "ranking"
      ]
    }
  },
  "matchqueue": {
    "dir": "match-queue",
    "slots": {
      "play": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1600
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            590,
            1280
          ]
        }
      },
      "queue-search": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1600
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            590,
            1280
          ]
        }
      },
      "teams-explore": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1600
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            590,
            1280
          ]
        }
      },
      "team-detail": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1600
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            738,
            1600
          ]
        }
      },
      "central": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1600
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            590,
            1280
          ]
        }
      },
      "players": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1600
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            590,
            1280
          ]
        }
      },
      "player-detail": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1600
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            590,
            1280
          ]
        }
      },
      "market": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1600
          ],
          "en": [
            738,
            1600
          ],
          "es": [
            590,
            1280
          ]
        }
      },
      "account": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1600
          ],
          "en": [
            590,
            1280
          ],
          "es": [
            590,
            1280
          ]
        }
      },
      "lineup": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "platforms": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "history": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "clubs": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "club-detail": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "playstyles": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "chemistry": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "evolutions": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "controls": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "notifications": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "login": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      }
    },
    "blocks": {
      "j1": [
        "login"
      ],
      "j2": [
        "teams-explore",
        "team-detail"
      ],
      "j3": [
        "play",
        "platforms",
        "lineup",
        "queue-search",
        "history"
      ],
      "j4": [
        "playstyles",
        "chemistry",
        "evolutions",
        "controls"
      ],
      "j5": [
        "account",
        "notifications"
      ]
    }
  },
  "aprovaura": {
    "dir": "aura",
    "slots": {
      "home": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "practice": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "practice-more": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "trail": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "trail-topics": {
        "locales": [
          "pt-BR",
          "es",
          "en"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "trail-question": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "mock-build": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "mock-question": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "level-up": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "essay-themes": {
        "locales": [
          "pt-BR"
        ],
        "dims": {
          "pt-BR": [
            590,
            1280
          ]
        }
      },
      "essay-submit": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "essay-score": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "essay-feedback": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "map": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "map-done": {
        "locales": [
          "pt-BR",
          "es",
          "en"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "topics": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "mock-build-more": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "profile": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "essay-proposal": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "essay-correcting": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "essay-list": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "mock-summary": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "mock-submit": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "mock-result": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "mock-review": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "subjects": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "current-affairs": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "current-affairs-dossier": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "review-errors": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "essay-editor": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "settings-theme": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "settings-language": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "login": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "signup": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "sub-72h": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "sub-periodo-gratis": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "sub-planos": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "sub-pagamento": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            591,
            1280
          ],
          "en": [
            591,
            1280
          ],
          "es": [
            591,
            1280
          ]
        }
      },
      "sub-pix": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            591,
            1280
          ],
          "en": [
            591,
            1280
          ],
          "es": [
            591,
            1280
          ]
        }
      },
      "sub-como-funciona": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "sub-cancelar": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            591,
            1280
          ],
          "en": [
            591,
            1280
          ],
          "es": [
            591,
            1280
          ]
        }
      },
      "sub-cancelada": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            576,
            1280
          ],
          "en": [
            576,
            1280
          ],
          "es": [
            576,
            1280
          ]
        }
      },
      "study-trails": {
        "locales": ["pt-BR", "en", "es"],
        "dims": {"pt-BR": [576, 1280], "en": [576, 1280], "es": [576, 1280]}
      },
      "flash-hub": {
        "locales": ["pt-BR", "en", "es"],
        "dims": {"pt-BR": [576, 1280], "en": [576, 1280], "es": [576, 1280]}
      },
      "flash-subjects": {
        "locales": ["pt-BR", "en", "es"],
        "dims": {"pt-BR": [576, 1280], "en": [576, 1280], "es": [576, 1280]}
      },
      "flash-topics": {
        "locales": ["pt-BR", "en", "es"],
        "dims": {"pt-BR": [576, 1280], "en": [576, 1280], "es": [576, 1280]}
      }
    },
    "blocks": {
      "j1": [
        "login",
        "signup",
        "home"
      ],
      "j2": [
        "practice",
        "practice-more",
        "subjects",
        "trail",
        "trail-topics",
        "trail-question",
        "current-affairs",
        "current-affairs-dossier",
        "review-errors"
      ],
      "j3": [
        "mock-build",
        "mock-build-more",
        "mock-summary",
        "mock-question",
        "mock-submit",
        "mock-result",
        "mock-review"
      ],
      "j4": [
        "essay-list",
        "essay-proposal",
        "essay-editor",
        "essay-submit",
        "essay-correcting",
        "essay-score",
        "essay-feedback"
      ],
      "j5": [
        "topics",
        "map",
        "map-done"
      ],
      "j6": [
        "profile",
        "level-up",
        "settings-theme",
        "settings-language"
      ],
      "j7": [
        "sub-72h",
        "sub-periodo-gratis",
        "sub-planos",
        "sub-pagamento",
        "sub-pix",
        "sub-como-funciona",
        "sub-cancelar",
        "sub-cancelada"
      ],
      "j8": [
        "study-trails",
        "flash-hub",
        "flash-subjects",
        "flash-topics"
      ]
    }
  },
  "lapelve": {
    "dir": "la-pelve",
    "slots": {
      "login": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "home": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "schedule": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "patient-form": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "financial-report": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "patients": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "signup": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "whatsapp": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "patient-detail": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "patient-anamnesis": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "patient-urinary": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "patient-treatment": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "evolutions": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "schedule-new": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "financial-new": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      }
    },
    "blocks": {
      "j1": [
        "login",
        "signup",
        "home"
      ],
      "j2": [
        "schedule",
        "schedule-new"
      ],
      "j3": [
        "patients",
        "patient-form",
        "patient-anamnesis",
        "patient-urinary",
        "patient-treatment",
        "patient-detail",
        "evolutions"
      ],
      "j4": [
        "financial-report",
        "financial-new",
        "whatsapp"
      ]
    }
  },
  "bebometro": {
    "dir": "bebometro",
    "slots": {
      "login": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "signup": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "home": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "start-outing": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "outing": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "budget": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "by-person": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "table": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "scenario": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "catalog": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "drink-detail": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "drink-sources": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "custom-drink": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "new-order": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "shared-bottle": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "repeat": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "bill": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "tab": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "split": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "share-split": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "end-outing": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "summary": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "summary-table": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "history": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "stats": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "games": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "game-setup": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "game-play": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "tip-glass": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "bafometro": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "custom-cards": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "settings": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      }
    },
    "blocks": {
      "j1": [
        "login",
        "signup",
        "home"
      ],
      "j2": [
        "start-outing",
        "outing",
        "budget",
        "by-person",
        "table",
        "scenario"
      ],
      "j3": [
        "catalog",
        "drink-detail",
        "drink-sources",
        "custom-drink",
        "new-order",
        "shared-bottle",
        "repeat"
      ],
      "j4": [
        "bill",
        "tab",
        "split",
        "share-split"
      ],
      "j5": [
        "end-outing",
        "summary",
        "summary-table",
        "history",
        "stats"
      ],
      "j6": [
        "games",
        "game-setup",
        "game-play",
        "tip-glass",
        "bafometro",
        "custom-cards",
        "settings"
      ]
    }
  },
  "orbijob": {
    "dir": "orbijob",
    "slots": {
      "login": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "signup": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "home": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "explore": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "filters": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "job-detail": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "no-results": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "job-menu": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "recommendations": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "why": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "save-search": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "saved-searches": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "notifications": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "application-kit": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "applications": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "application-detail": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "compare": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "profile-hub": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "professional-profile": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "resumes": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "resume-review": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "settings": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "language": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      }
    },
    "blocks": {
      "j1": [
        "login",
        "signup",
        "home"
      ],
      "j2": [
        "explore",
        "filters",
        "job-detail",
        "no-results",
        "job-menu"
      ],
      "j3": [
        "recommendations",
        "why",
        "save-search",
        "saved-searches",
        "notifications"
      ],
      "j4": [
        "application-kit",
        "applications",
        "application-detail",
        "compare"
      ],
      "j5": [
        "profile-hub",
        "professional-profile",
        "resumes",
        "resume-review"
      ],
      "j6": [
        "settings",
        "language"
      ]
    }
  },
  "busaogyn": {
    "dir": "busaogyn",
    "slots": {
      "search": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "arrivals": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "arrivals-list": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "tracking": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "night-tracking": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "favorites": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "lines": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "settings": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      },
      "night-arrivals": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1597
          ],
          "en": [
            738,
            1597
          ],
          "es": [
            738,
            1597
          ]
        }
      }
    },
    "blocks": {
      "j1": [
        "search",
        "arrivals",
        "arrivals-list"
      ],
      "j2": [
        "tracking",
        "night-tracking"
      ],
      "j3": [
        "favorites",
        "lines"
      ],
      "j4": [
        "settings",
        "night-arrivals"
      ]
    }
  },
  "jardimfeliz": {
    "dir": "jardim-feliz",
    "slots": {
      "garden": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1640
          ],
          "en": [
            738,
            1640
          ],
          "es": [
            738,
            1640
          ]
        }
      },
      "new-plant": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1640
          ],
          "en": [
            738,
            1640
          ],
          "es": [
            738,
            1640
          ]
        }
      },
      "plant-detail": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1640
          ],
          "en": [
            738,
            1640
          ],
          "es": [
            738,
            1640
          ]
        }
      },
      "health": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1640
          ],
          "en": [
            738,
            1640
          ],
          "es": [
            738,
            1640
          ]
        }
      },
      "identify": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1640
          ],
          "en": [
            738,
            1640
          ],
          "es": [
            738,
            1640
          ]
        }
      },
      "learn": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1640
          ],
          "en": [
            738,
            1640
          ],
          "es": [
            738,
            1640
          ]
        }
      },
      "foods": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1640
          ],
          "en": [
            738,
            1640
          ],
          "es": [
            738,
            1640
          ]
        }
      },
      "games": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1640
          ],
          "en": [
            738,
            1640
          ],
          "es": [
            738,
            1640
          ]
        }
      },
      "calendar": {
        "locales": [
          "pt-BR",
          "en",
          "es"
        ],
        "dims": {
          "pt-BR": [
            738,
            1640
          ],
          "en": [
            738,
            1640
          ],
          "es": [
            738,
            1640
          ]
        }
      }
    },
    "blocks": {
      "j1": [
        "garden",
        "new-plant"
      ],
      "j2": [
        "plant-detail",
        "health"
      ],
      "j3": [
        "identify"
      ],
      "j4": [
        "learn",
        "foods",
        "games",
        "calendar"
      ]
    }
  }
};

  function slotFor(project, slot, locale) {
    var p = DATA[project];
    var s = p && p.slots[slot];
    if (!s || s.locales.indexOf(locale) < 0) return null;
    var d = s.dims[locale] || [0, 0];
    return {
      id: slot,
      locale: locale,
      src: BASE + "/" + p.dir + "/screens/" + locale + "/" + slot + ".webp",
      w: d[0],
      h: d[1],
      altKey: "shots." + project + "." + slot + ".alt",
      titleKey: "shots." + project + "." + slot + ".title",
      captionKey: "shots." + project + "." + slot + ".caption"
    };
  }

  // Só os slots do bloco que existem no idioma pedido.
  function blockFor(project, blockId, locale) {
    var p = DATA[project];
    var ids = (p && p.blocks[blockId]) || [];
    return ids.map(function (id) { return slotFor(project, id, locale); }).filter(Boolean);
  }

  // Modelo { "pt-BR": [{src, alt}], en: [...], es: [...] } (alt resolvido por t(key, null, locale))
  function buildScreenshots(project, blockId, t) {
    var out = {};
    LOCALES.forEach(function (l) {
      out[l] = blockFor(project, blockId, l).map(function (s) {
        return { src: s.src, alt: t ? t(s.altKey, null, l) : s.altKey };
      });
    });
    return out;
  }

  return { LOCALES: LOCALES, DATA: DATA, slotFor: slotFor, blockFor: blockFor, buildScreenshots: buildScreenshots };
});

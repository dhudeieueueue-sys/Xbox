import { Game } from "./types";
import edgeBrowserCover from "./assets/images/edge_browser_cover_1785684012592.jpg";

export const GAMES_DB: Game[] = [
  {
    id: "xbox_store_app",
    title: "Xbox Store",
    type: "app",
    coverUrl: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?q=80&w=600&auto=format&fit=crop",
    backdropUrl: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=1920&auto=format&fit=crop",
    genre: "Loja Oficial / Xbox Store",
    sizeGB: 0.5,
    rating: "E for Everyone",
    developer: "Microsoft Xbox",
    releaseYear: 2026,
    description: "Navegue, compre e instale centenas de jogos no seu console Xbox Series X com capas reais, downloads ultrarrápidos e Game Pass.",
    installed: true,
    gameplayMockup: {
      tagline: "A LOJA OFICIAL DO XBOX SERIES X",
      features: ["Instalação direta no console", "Filtro por categorias e busca", "Download em tempo real com barra animada", "Garantia de atualização automática"],
      mainColor: "#107C41"
    }
  },
  {
    id: "forza_horizon_5",
    title: "Forza Horizon 5",
    coverUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1551360/library_600x900_2x.jpg",
    backdropUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1551360/library_hero.jpg",
    genre: "Racing / Open World",
    sizeGB: 112.5,
    rating: "E for Everyone",
    developer: "Playground Games",
    releaseYear: 2021,
    description: "Explore the vibrant and ever-evolving open world landscapes of Mexico with limitless, fun driving action in hundreds of the world's greatest cars.",
    installed: true,
    gameplayMockup: {
      tagline: "MEXICO'S ULTIMATE DRIVING ADVENTURE",
      features: ["Dynamic Seasons & Weather", "500+ Supercars to Collect", "Interactive Campaign & Races", "Cross-Country Sandbox Explorer"],
      mainColor: "#FF2E93"
    }
  },
  {
    id: "starfield",
    title: "Starfield",
    coverUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1716740/library_600x900_2x.jpg",
    backdropUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1716740/library_hero.jpg",
    genre: "RPG / Sci-Fi",
    sizeGB: 139.8,
    rating: "M for Mature",
    developer: "Bethesda Game Studios",
    releaseYear: 2023,
    description: "Starfield is the first new universe in 25 years from Bethesda Game Studios. Create any character you want and explore with unparalleled freedom as you embark on an epic journey to answer humanity's greatest mystery.",
    installed: true,
    gameplayMockup: {
      tagline: "FOR ALL, INTO THE STARFIELD",
      features: ["Build Custom Starships", "Explore Over 1000 Planets", "Join Constellation & Factions", "Advanced Outpost Management"],
      mainColor: "#0D2C54"
    }
  },
  {
    id: "cyberpunk_2077",
    title: "Cyberpunk 2077: Phantom Liberty",
    coverUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1091500/library_600x900_2x.jpg",
    backdropUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1091500/library_hero.jpg",
    genre: "RPG / Cyberpunk / Open World",
    sizeGB: 85.0,
    rating: "M for Mature",
    developer: "CD PROJEKT RED",
    releaseYear: 2023,
    description: "Cyberpunk 2077 é um RPG de ação e aventura em mundo aberto ambientado na megalópole de Night City, onde você joga como um mercenário cibernético.",
    installed: false,
    gameplayMockup: {
      tagline: "BEM-VINDO A NIGHT CITY",
      features: ["Night City totalmente explorável", "Implantes cibernéticos e combate", "Trilha sonora cyberpunk imersiva", "Expansão Phantom Liberty"],
      mainColor: "#FCEE09"
    }
  },
  {
    id: "ea_fc_24",
    title: "EA SPORTS FC 24",
    coverUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2195250/library_600x900_2x.jpg",
    backdropUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2195250/library_hero.jpg",
    genre: "Esportes / Futebol",
    sizeGB: 52.0,
    rating: "E for Everyone",
    developer: "EA Vancouver",
    releaseYear: 2024,
    description: "O EA SPORTS FC 24 é o início de uma nova era para o jogo de todo mundo: mais de 19.000 atletas com licença total, mais de 700 times e mais de 30 ligas.",
    installed: false,
    gameplayMockup: {
      tagline: "O JOGO DE TODO MUNDO",
      features: ["Tecnologia HyperMotionV", "Modo Ultimate Team de Próxima Geração", "Modo Carreira de Jogador e Técnico", "Cross-play nos consoles de nova geração"],
      mainColor: "#00E676"
    }
  },
  {
    id: "gta_6",
    title: "Grand Theft Auto VI",
    coverUrl: "https://media.rockstargames.com/rockstargames-newsite/img/global/games/fob/mobile/gtavi.jpg",
    backdropUrl: "https://media.rockstargames.com/rockstargames-newsite/img/global/downloads/buddy/gtavi/gtavi_lucia_jason_1920x1080.jpg",
    genre: "Ação / Aventura / Mundo Aberto",
    sizeGB: 150.0,
    rating: "M for Mature",
    developer: "Rockstar Games",
    releaseYear: 2026,
    description: "Grand Theft Auto VI viaja para o estado de Leonida, lar das ruas neons de Vice City e além, na maior e mais imersiva evolução da franquia Grand Theft Auto até hoje.",
    installed: true,
    gameplayMockup: {
      tagline: "BEM-VINDO A VICE CITY",
      features: ["Vice City expansiva e estado de Leonida", "Protagonistas duplos Lucia e Jason", "Mundo aberto dinâmico ultra-realista", "Modo gráficos 4K Ray Tracing em 60 FPS"],
      mainColor: "#FF007F"
    }
  },
  {
    id: "palworld",
    title: "Palworld",
    coverUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1623730/library_600x900_2x.jpg",
    backdropUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1623730/library_hero.jpg",
    genre: "Sobrevivência / Aventura / Criaturas",
    sizeGB: 16.0,
    rating: "T for Teen",
    developer: "Pocketpair",
    releaseYear: 2024,
    description: "Colecione criaturas misteriosas chamadas 'Pals' neste imenso jogo de sobrevivência e construção em mundo aberto no Xbox Series X.",
    installed: true,
    gameplayMockup: {
      tagline: "LUTE, CONSTRUA E CAPTURE PALS",
      features: ["Mais de 100 Pals para capturar e treinar", "Construção de bases automatizadas", "Modo multijogador cooperativo", "Exploração de masmorras e chefes"],
      mainColor: "#00B4D8"
    }
  },
  {
    id: "black_myth_wukong",
    title: "Black Myth: Wukong",
    coverUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2358720/library_600x900_2x.jpg",
    backdropUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2358720/library_hero.jpg",
    genre: "RPG de Ação / Mitologia",
    sizeGB: 130.0,
    rating: "M for Mature",
    developer: "Game Science",
    releaseYear: 2024,
    description: "Um RPG de ação enraizado na mitologia chinesa baseado em 'Jornada ao Oeste'. Você embarcará como o Predestinado para desvendar a verdade sob a cortina de uma gloriosa lenda do passado.",
    installed: false,
    gameplayMockup: {
      tagline: "DESPERTE O PODER DO PREDESTINADO",
      features: ["Transformações e feitiços lendários", "Gráficos Unreal Engine 5 espetaculares", "Combate épico com bastão mágico", "Dezenas de chefes mitológicos"],
      mainColor: "#E63946"
    }
  },
  {
    id: "hellblade_2",
    title: "Senua's Saga: Hellblade II",
    coverUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1155330/library_600x900_2x.jpg",
    backdropUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1155330/library_hero.jpg",
    genre: "Ação / Aventura Cinemática",
    sizeGB: 50.0,
    rating: "M for Mature",
    developer: "Ninja Theory / Xbox Game Studios",
    releaseYear: 2024,
    description: "Na sequência do premiado Hellblade: Senua's Sacrifice, Senua retorna em uma jornada brutal de sobrevivência através do mito e do tormento da Islândia Viking.",
    installed: true,
    gameplayMockup: {
      tagline: "SUPERE A ESCURIDÃO INTERIOR",
      features: ["Fidelidade gráfica e áudio binaural 3D", "Combates viscelares de espada", "Narrativa cinematográfica profunda", "Otimizado 100% para o Xbox Series X"],
      mainColor: "#2A9D8F"
    }
  },
  {
    id: "elden_ring",
    title: "Elden Ring",
    coverUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1245620/library_600x900_2x.jpg",
    backdropUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1245620/library_hero.jpg",
    genre: "RPG de Ação / Souls-like",
    sizeGB: 60.0,
    rating: "M for Mature",
    developer: "FromSoftware / Bandai Namco",
    releaseYear: 2022,
    description: "Levante-se, Maculado, e seja guiado pela graça para empunhar o poder do Anel Prístino e se tornar um Lorde Prístino nas Terras Intermédias.",
    installed: false,
    gameplayMockup: {
      tagline: "LEVANTE-SE, MACULADO",
      features: ["Mundo aberto colossal e misterioso", "Chefes memoráveis e combates exigentes", "Criação livre de builds de magia e espadas", "Modo cooperativo online"],
      mainColor: "#D4AF37"
    }
  },
  {
    id: "mortal_kombat_1",
    title: "Mortal Kombat 1",
    coverUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1787070/library_600x900_2x.jpg",
    backdropUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1787070/library_hero.jpg",
    genre: "Luta / Ação",
    sizeGB: 100.0,
    rating: "M for Mature",
    developer: "NetherRealm Studios",
    releaseYear: 2023,
    description: "Descubra um Universo de Mortal Kombat renascido, criado pelo Deus do Fogo Liu Kang. Mortal Kombat 1 inaugura uma nova era da franquia com um novo sistema de combate e Fatalities brutais.",
    installed: false,
    gameplayMockup: {
      tagline: "ESTÁ EM NOSSO SANGUE",
      features: ["Parceiros de Luta Kameo", "Modo História Cinemático Intergaláctico", "Fatalities cinematográficos em 4K", "Desafios do Modo Invasão"],
      mainColor: "#FF8C00"
    }
  },
  {
    id: "hogwarts_legacy",
    title: "Hogwarts Legacy",
    coverUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/990080/library_600x900_2x.jpg",
    backdropUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/990080/library_hero.jpg",
    genre: "RPG / Magia / Mundo Aberto",
    sizeGB: 85.0,
    rating: "T for Teen",
    developer: "Avalanche Software",
    releaseYear: 2023,
    description: "Hogwarts Legacy é um RPG de ação em mundo aberto ambientado no mundo apresentado nos livros de Harry Potter. Viva Hogwarts nos anos 1800.",
    installed: false,
    gameplayMockup: {
      tagline: "VIVA O INESPERADO EM HOGWARTS",
      features: ["Explore a Escola de Magia e Hogsmeade", "Aprenda feitiços e poções mágicas", "Monte criaturas fantásticas no ar", "Defina a sua casa no Chapéu Seletor"],
      mainColor: "#722F37"
    }
  },
  {
    id: "cod_mw3",
    title: "Call of Duty: MWIII",
    coverUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1938090/library_600x900_2x.jpg",
    backdropUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1938090/library_hero.jpg",
    genre: "Action / Shooter",
    sizeGB: 145.0,
    rating: "M for Mature",
    developer: "Sledgehammer Games",
    releaseYear: 2023,
    description: "In the direct sequel to the record-breaking Call of Duty: Modern Warfare II, Captain Price and Task Force 141 face off against the ultimate threat, Vladimir Makarov.",
    installed: true,
    gameplayMockup: {
      tagline: "ADAPT OR DIE AGAINST THE ULTIMATE THREAT",
      features: ["All-New Open Combat Missions", "Classic Multiplayer Maps Remastered", "Epic Open-World Zombies Mode", "Tactical Stance & Custom Loadouts"],
      mainColor: "#D11A2A"
    }
  },
  {
    id: "halo_infinite",
    title: "Halo Infinite",
    coverUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1240440/library_600x900_2x.jpg",
    backdropUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1240440/library_hero.jpg",
    genre: "Sci-Fi / Shooter",
    sizeGB: 68.2,
    rating: "T for Teen",
    developer: "343 Industries",
    releaseYear: 2021,
    description: "When all hope is lost and humanity's fate hangs in the balance, the Master Chief is ready to confront the most ruthless foe he's ever faced. Step inside the armor of humanity's greatest hero.",
    installed: true,
    gameplayMockup: {
      tagline: "BECOME THE MASTER CHIEF",
      features: ["Open-World Ring Exploration", "Grappleshot Traversal Gameplay", "Free-to-Play Competitive Arena", "Custom Forge Map Editor Mode"],
      mainColor: "#1E4620"
    }
  },
  {
    id: "ms_flight_sim",
    title: "Microsoft Flight Simulator 2024",
    coverUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1250410/library_600x900_2x.jpg",
    backdropUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1250410/library_hero.jpg",
    genre: "Simulação / Aviação",
    sizeGB: 120.0,
    rating: "E for Everyone",
    developer: "Asobo Studio",
    releaseYear: 2024,
    description: "Pilote aeronaves altamente detalhadas e precisas, desde aviões leves a jatos comerciais em um mundo surpreendentemente fidedigno.",
    installed: false,
    gameplayMockup: {
      tagline: "O MUNDO INTEIRO NA PALMA DA SUA MÃO",
      features: ["Planeta Terra renderizado em tempo real", "Clima dinâmico e tráfego aéreo ao vivo", "Carreira de aviação civil e resgate", "Mais de 40.000 aeroportos detalhados"],
      mainColor: "#00B0FF"
    }
  },
  {
    id: "tekken_8",
    title: "TEKKEN 8",
    coverUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1778820/library_600x900_2x.jpg",
    backdropUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1778820/library_hero.jpg",
    genre: "Luta / Ação",
    sizeGB: 80.0,
    rating: "T for Teen",
    developer: "Bandai Namco Studios",
    releaseYear: 2024,
    description: "Sinta o poder de cada golpe em TEKKEN 8, o capítulo mais recente da lendária franquia de jogos de luta de ação da Bandai Namco.",
    installed: false,
    gameplayMockup: {
      tagline: "A LUTA SE TORNA MAIS BRUTAL",
      features: ["Novo Sistema Heat de Combates", "Gráficos de alta fidelidade Unreal Engine 5", "Modo Arcade Quest customizável", "32 lutadores épicos no lançamento"],
      mainColor: "#E50914"
    }
  },
  {
    id: "rdr2",
    title: "Red Dead Redemption 2",
    coverUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1174180/library_600x900_2x.jpg",
    backdropUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1174180/library_hero.jpg",
    genre: "Action / Adventure / Open World",
    sizeGB: 119.5,
    rating: "M for Mature",
    developer: "Rockstar Games",
    releaseYear: 2018,
    description: "Winner of over 175 Game of the Year Awards and recipient of over 250 perfect scores, Red Dead Redemption 2 is an epic tale of honor and loyalty at the dawn of the modern age.",
    installed: true,
    gameplayMockup: {
      tagline: "OUTLAWS FOR LIFE",
      features: ["Vast living open world simulation", "Rich character-driven storyline", "Deep survival and wildlife mechanics", "Full cooperative Red Dead Online mode"],
      mainColor: "#C11B17"
    }
  },
  {
    id: "gta_v",
    title: "GTA V",
    coverUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/271590/library_600x900_2x.jpg",
    backdropUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/271590/library_hero.jpg",
    genre: "Action / Adventure / Open World",
    sizeGB: 110.0,
    rating: "M for Mature",
    developer: "Rockstar North",
    releaseYear: 2013,
    description: "When a young street hustler, a retired bank robber and a terrifying psychopath find themselves entangled with some of the most frightening and deranged elements of the underworld, they must pull off a series of dangerous heists to survive.",
    installed: true,
    gameplayMockup: {
      tagline: "WELCOME TO LOS SANTOS",
      features: ["Intertwined three-character storytelling", "Vast and diverse Blaine County playground", "Massive Grand Theft Auto Online updates", "First-person and third-person perspectives"],
      mainColor: "#1E7934"
    }
  },
  {
    id: "ms_edge_browser",
    title: "Microsoft Edge",
    type: "app",
    coverUrl: edgeBrowserCover,
    backdropUrl: edgeBrowserCover,
    genre: "Navegador Web / App",
    sizeGB: 0.8,
    rating: "E for Everyone",
    developer: "Microsoft Corporation",
    releaseYear: 2026,
    description: "Navegue pela internet, pesquise no Bing/Google, veja vídeos, acesse o YouTube e sites com o Microsoft Edge no seu Xbox.",
    installed: true,
    gameplayMockup: {
      tagline: "A INTERNET COMPLETA NO SEU XBOX",
      features: ["Navegação por abas", "Busca em tempo real", "Barra de favoritos", "Modo controle e mouse"],
      mainColor: "#0078D4"
    }
  },
  {
    id: "youtube_app",
    title: "YouTube",
    type: "app",
    coverUrl: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=600&auto=format&fit=crop",
    backdropUrl: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?q=80&w=1920&auto=format&fit=crop",
    genre: "Streaming / App",
    sizeGB: 0.4,
    rating: "E for Everyone",
    developer: "Google LLC",
    releaseYear: 2024,
    description: "Assista aos seus vídeos favoritos, gameplays, transmissões ao vivo e tutoriais em 4K no seu Xbox.",
    installed: true,
    gameplayMockup: {
      tagline: "ASSISTA O QUE VOCÊ AMA EM 4K",
      features: ["Vídeos em 4K HDR 60fps", "Transmissões ao vivo de games", "Listas de reprodução", "Modo controle Xbox"],
      mainColor: "#FF0000"
    }
  },
  {
    id: "spotify_app",
    title: "Spotify",
    type: "app",
    coverUrl: "https://images.unsplash.com/photo-1614680376593-902f749f7edc?q=80&w=600&auto=format&fit=crop",
    backdropUrl: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1920&auto=format&fit=crop",
    genre: "Música / App",
    sizeGB: 0.3,
    rating: "E for Everyone",
    developer: "Spotify AB",
    releaseYear: 2024,
    description: "Ouça suas músicas e podcasts favoritos em segundo plano enquanto joga os seus games preferidos.",
    installed: true,
    gameplayMockup: {
      tagline: "MÚSICA EM SEGUNDO PLANO ENQUANTO JOGA",
      features: ["Áudio em segundo plano", "Controle via celular", "Músicas e Podcasts", "Playlists para Gamers"],
      mainColor: "#1DB954"
    }
  }
];

export const AVATAR_PRESETS = [
  "https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=150&auto=format&fit=crop", // Green/dark avatar style
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop", // Cozy avatar
  "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=150&auto=format&fit=crop", // Gamer guy avatar
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop", // Gamer girl avatar
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
];

export const BACKGROUND_PRESETS = [
  {
    name: "Classic Fjord Mountain",
    url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1920&auto=format&fit=crop"
  },
  {
    name: "Cozy Cabin Aurora",
    url: "https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?q=80&w=1920&auto=format&fit=crop"
  },
  {
    name: "Cyberpunk Alleyway",
    url: "https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?q=80&w=1920&auto=format&fit=crop"
  },
  {
    name: "Carbon Fiber Grid",
    url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1920&auto=format&fit=crop"
  }
];

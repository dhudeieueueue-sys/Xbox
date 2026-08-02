import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Globe,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Home,
  Plus,
  X,
  Search,
  Bookmark,
  ZoomIn,
  ZoomOut,
  Maximize2,
  ExternalLink,
  ShieldCheck,
  Star,
  Monitor,
  Pin,
  Sparkles,
  Gamepad2,
  Volume2,
  VolumeX,
  Sliders,
  History,
  Download,
  Moon,
  Sun,
  ShieldAlert,
  MousePointer,
  Check,
  Trash2,
  Clock,
  FileText,
  Smartphone,
  Tv,
  Layers,
  HelpCircle,
  Share2
} from "lucide-react";
import { xboxSound } from "../sound";

interface WebBrowserScreenProps {
  onClose: () => void;
  onOpenGuide: () => void;
}

interface Tab {
  id: string;
  title: string;
  url: string;
  history: string[];
  historyIndex: number;
  isMuted?: boolean;
}

type SearchEngine = "bing" | "google" | "duckduckgo" | "yahoo" | "wikipedia" | "ecosia";
type UserAgentMode = "xbox" | "desktop" | "mobile";
type AdBlockMode = "strict" | "balanced" | "off";

const SEARCH_ENGINES: Record<SearchEngine, { name: string; url: string; icon: string; color: string }> = {
  bing: { name: "Microsoft Bing", url: "https://www.bing.com/search?q=", icon: "💎", color: "#00838F" },
  google: { name: "Google", url: "https://www.google.com/search?q=", icon: "🔍", color: "#4285F4" },
  duckduckgo: { name: "DuckDuckGo", url: "https://duckduckgo.com/?q=", icon: "🦆", color: "#DE5833" },
  yahoo: { name: "Yahoo! Search", url: "https://search.yahoo.com/search?p=", icon: "🟣", color: "#6001D2" },
  wikipedia: { name: "Wikipedia", url: "https://pt.wikipedia.org/wiki/Especial:Pesquisar?search=", icon: "📚", color: "#6B7280" },
  ecosia: { name: "Ecosia (Plante Árvores)", url: "https://www.ecosia.org/search?q=", icon: "🌱", color: "#00B087" },
};

const DEFAULT_BOOKMARKS = [
  { name: "Google", url: "https://www.google.com", icon: "🔍", color: "#4285F4" },
  { name: "Xbox Cloud", url: "https://www.xbox.com/play", icon: "🎮", color: "#107C41" },
  { name: "YouTube", url: "https://www.youtube.com", icon: "▶", color: "#FF0000" },
  { name: "Twitch", url: "https://www.twitch.tv", icon: "💜", color: "#9146FF" },
  { name: "Wikipedia", url: "https://pt.wikipedia.org", icon: "📚", color: "#6B7280" },
  { name: "Bing", url: "https://www.bing.com", icon: "💎", color: "#00838F" },
  { name: "Reddit", url: "https://www.reddit.com", icon: "🤖", color: "#FF4500" },
];

const SUGGESTIONS_DATABASE = [
  "xbox cloud gaming brasil",
  "xbox series x jogos 2026",
  "forza horizon 5 melhores carros",
  "starfield modding guia",
  "noticias de tecnologia hoje",
  "como conectar controle no pc",
  "como melhorar ping no xbox",
  "game pass ultilmate vale a pena",
  "halo infinite multiplayer dicas",
  "youtube 4k wallpapers xbox",
  "previsão do tempo para hoje",
  "jogos gratis xbox store",
  "wikipedia historia dos videogames",
];

export const WebBrowserScreen: React.FC<WebBrowserScreenProps> = ({
  onClose,
  onOpenGuide,
}) => {
  // Browser Core States
  const [tabs, setTabs] = useState<Tab[]>([
    {
      id: "tab-1",
      title: "Início - Microsoft Edge",
      url: "https://www.bing.com",
      history: ["https://www.bing.com"],
      historyIndex: 0,
      isMuted: false,
    },
  ]);
  const [activeTabId, setActiveTabId] = useState<string>("tab-1");
  const [urlInput, setUrlInput] = useState<string>("https://www.bing.com");
  const [searchSuggestions, setSearchSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState<boolean>(false);
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [bookmarks, setBookmarks] = useState(DEFAULT_BOOKMARKS);
  const [isPinnedToDashboard, setIsPinnedToDashboard] = useState<boolean>(false);

  // Advanced Browser Options & Settings
  const [searchEngine, setSearchEngine] = useState<SearchEngine>("bing");
  const [userAgent, setUserAgent] = useState<UserAgentMode>("xbox");
  const [adBlocker, setAdBlocker] = useState<AdBlockMode>("strict");
  const [blockedAdsCount, setBlockedAdsCount] = useState<number>(318);
  const [darkModeWeb, setDarkModeWeb] = useState<boolean>(true);
  const [readerMode, setReaderMode] = useState<boolean>(false);
  const [useVirtualCursor, setUseVirtualCursor] = useState<boolean>(true);
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 50 }); // percentage

  // Modals & Panels
  const [showOptionsMenu, setShowOptionsMenu] = useState<boolean>(false);
  const [showHistoryModal, setShowHistoryModal] = useState<boolean>(false);
  const [showDownloadsModal, setShowDownloadsModal] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // History & Downloads Lists
  const [historyList, setHistoryList] = useState<Array<{ id: string; title: string; url: string; date: string }>>([
    { id: "h1", title: "Microsoft Bing - Pesquisa", url: "https://www.bing.com", date: "Hoje, 14:20" },
    { id: "h2", title: "Xbox Cloud Gaming (Beta)", url: "https://www.xbox.com/play", date: "Hoje, 13:45" },
    { id: "h3", title: "YouTube Brasil - Vídeos", url: "https://www.youtube.com", date: "Hoje, 11:10" },
    { id: "h4", title: "Wikipedia - Xbox Series X", url: "https://pt.wikipedia.org", date: "Ontem, 20:15" },
  ]);

  const [downloadsList, setDownloadsList] = useState<Array<{ id: string; name: string; size: string; date: string; status: "completed" | "downloading" }>>([
    { id: "d1", name: "xbox_series_x_wallpaper_4k.png", size: "8.4 MB", date: "Hoje, 14:05", status: "completed" },
    { id: "d2", name: "forza_horizon_5_setup_guide.pdf", size: "3.2 MB", date: "Hoje, 12:30", status: "completed" },
    { id: "d3", name: "halo_theme_audio_hd.mp3", size: "14.1 MB", date: "Ontem, 18:40", status: "completed" },
  ]);

  const urlInputRef = useRef<HTMLInputElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  const playTick = () => xboxSound.playTick();
  const playAccept = () => xboxSound.playAccept();

  const handleVirtualClick = () => {
    if (!useVirtualCursor) return;
    
    // Convert percentage cursorPos to absolute viewport pixels
    const pxX = (cursorPos.x / 100) * window.innerWidth;
    const pxY = (cursorPos.y / 100) * window.innerHeight;
    
    // Temporarily hide cursor element to avoid capturing itself
    const cursorEl = document.getElementById("virtual-browser-cursor");
    if (cursorEl) {
      cursorEl.style.display = "none";
    }
    
    const element = document.elementFromPoint(pxX, pxY) as HTMLElement | null;
    
    if (cursorEl) {
      cursorEl.style.display = "";
    }
    
    if (element) {
      // Find the nearest clickable parent element
      let clickable = element;
      while (clickable && clickable !== document.body) {
        const tagName = clickable.tagName.toLowerCase();
        const hasOnClick = clickable.getAttribute("onclick") || (clickable as any).onclick;
        const isButtonOrLink = tagName === "button" || tagName === "a" || clickable.getAttribute("role") === "button";
        const hasClickClass = clickable.classList.contains("cursor-pointer") || clickable.classList.contains("clickable");
        
        if (isButtonOrLink || hasOnClick || hasClickClass) {
          playAccept();
          // If it's an input/textarea, focus it
          if (tagName === "input" || tagName === "textarea") {
            (clickable as HTMLInputElement).focus();
          } else {
            clickable.click();
          }
          return;
        }
        clickable = clickable.parentElement as HTMLElement;
      }
      
      // If no clickable parent was found, click the original element
      playAccept();
      element.click();
    }
  };

  const handleScroll = (direction: "up" | "down") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 180;
      scrollContainerRef.current.scrollBy({
        top: direction === "up" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Controller / Keyboard Listener for Full Overlay Control
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();

      // If typing inside URL input, don't hijack normal letter keys except shortcuts
      if (document.activeElement === urlInputRef.current) {
        if (e.key === "Enter") {
          e.preventDefault();
          handleNavigate(urlInput);
          urlInputRef.current?.blur();
        } else if (e.key === "Escape") {
          urlInputRef.current?.blur();
        }
        return;
      }

      // Y Key -> Focus URL / Search Input Bar
      if (key === "y") {
        e.preventDefault();
        playTick();
        urlInputRef.current?.focus();
        urlInputRef.current?.select();
        return;
      }

      // X Key -> New Tab
      if (key === "x") {
        e.preventDefault();
        handleNewTab();
        return;
      }

      // B Key or Backspace -> Go Back
      if (e.key === "Backspace" || key === "b") {
        if (showOptionsMenu || showHistoryModal || showDownloadsModal) {
          e.preventDefault();
          playTick();
          setShowOptionsMenu(false);
          setShowHistoryModal(false);
          setShowDownloadsModal(false);
          return;
        }
        if (activeTab.historyIndex > 0) {
          e.preventDefault();
          handleBack();
        }
        return;
      }

      // V Key -> Toggle Options Menu
      if (key === "v") {
        e.preventDefault();
        playTick();
        setShowOptionsMenu((prev) => !prev);
        return;
      }

      // Enter (A button) -> Simulate click on element under virtual cursor
      if (e.key === "Enter") {
        const activeTag = document.activeElement?.tagName.toLowerCase();
        if (activeTag !== "input" && activeTag !== "textarea") {
          e.preventDefault();
          handleVirtualClick();
          return;
        }
      }

      // PageUp / PageDown (Triggers LT/RT or LB/RB) -> Scroll page!
      if (e.key === "PageUp") {
        e.preventDefault();
        playTick();
        handleScroll("up");
        return;
      } else if (e.key === "PageDown") {
        e.preventDefault();
        playTick();
        handleScroll("down");
        return;
      }

      // Virtual Cursor Directional Nudges with D-Pad or Arrow Keys
      if (useVirtualCursor) {
        if (e.key === "ArrowUp" || key === "w") {
          setCursorPos((c) => ({ ...c, y: Math.max(5, c.y - 2.5) }));
        } else if (e.key === "ArrowDown" || key === "s") {
          setCursorPos((c) => ({ ...c, y: Math.min(95, c.y + 2.5) }));
        } else if (e.key === "ArrowLeft" || key === "a") {
          setCursorPos((c) => ({ ...c, x: Math.max(5, c.x - 2.5) }));
        } else if (e.key === "ArrowRight" || key === "d") {
          setCursorPos((c) => ({ ...c, x: Math.min(95, c.x + 2.5) }));
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeTab, tabs, showOptionsMenu, showHistoryModal, showDownloadsModal, useVirtualCursor, urlInput, cursorPos]);

  // Autocomplete Suggestions Calculation
  useEffect(() => {
    if (!urlInput.trim() || urlInput.startsWith("http")) {
      setSearchSuggestions([]);
      setShowSuggestions(false);
      return;
    }
    const query = urlInput.toLowerCase().trim();
    const filtered = SUGGESTIONS_DATABASE.filter((s) => s.includes(query)).slice(0, 5);
    if (filtered.length === 0) {
      filtered.push(`${query} xbox store`, `${query} wikipedia`, `${query} youtube video`);
    }
    setSearchSuggestions(filtered);
    setShowSuggestions(true);
  }, [urlInput]);

  const switchTabRelative = (dir: number) => {
    const currentIdx = tabs.findIndex((t) => t.id === activeTabId);
    let nextIdx = currentIdx + dir;
    if (nextIdx < 0) nextIdx = tabs.length - 1;
    if (nextIdx >= tabs.length) nextIdx = 0;
    const targetTab = tabs[nextIdx];
    setActiveTabId(targetTab.id);
    setUrlInput(targetTab.url);
  };

  const handleNavigate = (newUrl: string) => {
    let target = newUrl.trim();
    if (!target) return;

    setShowSuggestions(false);

    if (!target.startsWith("http://") && !target.startsWith("https://")) {
      if (target.includes(".") && !target.includes(" ")) {
        target = `https://${target}`;
      } else {
        // Build Search Query URL according to selected Search Engine
        const engineBase = SEARCH_ENGINES[searchEngine].url;
        target = `${engineBase}${encodeURIComponent(target)}`;
      }
    }

    setUrlInput(target);

    // Add to history list
    const newTitle = getTitleFromUrl(target);
    setHistoryList((prev) => [
      { id: `h-${Date.now()}`, title: newTitle, url: target, date: "Agora" },
      ...prev,
    ]);

    setTabs((prev) =>
      prev.map((tab) => {
        if (tab.id === activeTabId) {
          const newHistory = tab.history.slice(0, tab.historyIndex + 1);
          newHistory.push(target);
          return {
            ...tab,
            url: target,
            title: newTitle,
            history: newHistory,
            historyIndex: newHistory.length - 1,
          };
        }
        return tab;
      })
    );
  };

  const getTitleFromUrl = (url: string) => {
    try {
      const parsed = new URL(url);
      const query = parsed.searchParams.get("q") || parsed.searchParams.get("search") || parsed.searchParams.get("p");
      if (query) return `Busca: ${query}`;
      if (parsed.hostname.includes("google")) return "Google Search";
      if (parsed.hostname.includes("bing")) return "Microsoft Bing";
      if (parsed.hostname.includes("xbox")) return "Xbox Cloud Gaming";
      if (parsed.hostname.includes("youtube")) return "YouTube - Vídeos";
      if (parsed.hostname.includes("wikipedia")) return "Wikipedia, a Enciclopédia Livre";
      if (parsed.hostname.includes("twitch")) return "Twitch - Transmissões ao Vivo";
      if (parsed.hostname.includes("reddit")) return "Reddit - O Coração da Internet";
      return parsed.hostname.replace("www.", "");
    } catch (e) {
      return url;
    }
  };

  const handleBack = () => {
    if (activeTab.historyIndex > 0) {
      playTick();
      const newIndex = activeTab.historyIndex - 1;
      const prevUrl = activeTab.history[newIndex];
      setUrlInput(prevUrl);
      setTabs((prev) =>
        prev.map((t) =>
          t.id === activeTabId
            ? { ...t, url: prevUrl, historyIndex: newIndex, title: getTitleFromUrl(prevUrl) }
            : t
        )
      );
    }
  };

  const handleForward = () => {
    if (activeTab.historyIndex < activeTab.history.length - 1) {
      playTick();
      const newIndex = activeTab.historyIndex + 1;
      const nextUrl = activeTab.history[newIndex];
      setUrlInput(nextUrl);
      setTabs((prev) =>
        prev.map((t) =>
          t.id === activeTabId
            ? { ...t, url: nextUrl, historyIndex: newIndex, title: getTitleFromUrl(nextUrl) }
            : t
        )
      );
    }
  };

  const handleNewTab = () => {
    playAccept();
    const newId = `tab-${Date.now()}`;
    const defaultUrl = SEARCH_ENGINES[searchEngine].url.split("?")[0];
    const newTab: Tab = {
      id: newId,
      title: "Nova Aba - Microsoft Edge",
      url: defaultUrl,
      history: [defaultUrl],
      historyIndex: 0,
      isMuted: false,
    };
    setTabs([...tabs, newTab]);
    setActiveTabId(newId);
    setUrlInput(defaultUrl);
  };

  const handleCloseTab = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    playTick();
    if (tabs.length === 1) {
      onClose();
      return;
    }
    const filtered = tabs.filter((t) => t.id !== id);
    setTabs(filtered);
    if (activeTabId === id) {
      setActiveTabId(filtered[filtered.length - 1].id);
      setUrlInput(filtered[filtered.length - 1].url);
    }
  };

  const handleToggleTabMute = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    playTick();
    setTabs((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isMuted: !t.isMuted } : t))
    );
  };

  const handleTogglePin = () => {
    playAccept();
    setIsPinnedToDashboard(!isPinnedToDashboard);
    showToast(isPinnedToDashboard ? "Removido da Dashboard" : "Edge fixado na Dashboard do Xbox!");
  };

  const handleClearData = () => {
    playAccept();
    setHistoryList([]);
    setBlockedAdsCount(0);
    showToast("Dados de navegação, cache e cookies limpos com sucesso!");
  };

  const handleSimulateDownload = (fileName: string) => {
    playAccept();
    const newDl = {
      id: `dl-${Date.now()}`,
      name: fileName,
      size: `${(Math.random() * 15 + 2).toFixed(1)} MB`,
      date: "Agora mesmo",
      status: "completed" as const,
    };
    setDownloadsList([newDl, ...downloadsList]);
    showToast(`Download concluído: ${fileName}`);
  };

  return (
    <div className="w-full h-full bg-[#0d0e12] text-white flex flex-col font-sans select-none animate-fade-in relative overflow-hidden">
      {/* 1. TOP EDGE NAVIGATION HEADER */}
      <div className="bg-[#181920] border-b border-neutral-800 flex flex-col shrink-0 shadow-xl z-20">
        {/* TABS ROW */}
        <div className="flex items-center px-3 pt-2 gap-1.5 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => {
            const isActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  playTick();
                  setActiveTabId(tab.id);
                  setUrlInput(tab.url);
                }}
                className={`group max-w-[220px] min-w-[140px] h-9 px-3 rounded-t-xl text-xs font-bold flex items-center justify-between gap-2 border-t border-x transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#252630] border-neutral-700/80 text-white shadow-md"
                    : "bg-[#14151a] border-transparent text-neutral-400 hover:text-neutral-200 hover:bg-[#1f2027]"
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  <Globe className={`w-3.5 h-3.5 ${isActive ? "text-blue-400" : "text-neutral-500"}`} />
                  <span className="truncate">{tab.title}</span>
                </div>

                <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100">
                  <span
                    onClick={(e) => handleToggleTabMute(tab.id, e)}
                    className="p-1 rounded hover:bg-neutral-700/60 text-neutral-400 hover:text-white transition-colors"
                    title={tab.isMuted ? "Desmutar Guia" : "Mutar Guia"}
                  >
                    {tab.isMuted ? <VolumeX className="w-3 h-3 text-red-400" /> : <Volume2 className="w-3 h-3 text-neutral-400" />}
                  </span>
                  <span
                    onClick={(e) => handleCloseTab(tab.id, e)}
                    className="p-1 rounded hover:bg-neutral-700/60 text-neutral-400 hover:text-white transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </span>
                </div>
              </button>
            );
          })}

          <button
            onClick={handleNewTab}
            className="w-8 h-8 rounded-full hover:bg-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white transition-colors cursor-pointer"
            title="Nova Aba (Aperte X no Controle)"
          >
            <Plus className="w-4 h-4" />
          </button>

          <div className="ml-auto flex items-center gap-2 pr-2">
            <span className="text-[10px] font-black text-blue-400 bg-blue-950/60 border border-blue-500/30 px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
              <Sparkles className="w-3 h-3" />
              <span>Microsoft Edge 4K Xbox</span>
            </span>

            <button
              onClick={onOpenGuide}
              className="p-1.5 rounded-lg hover:bg-neutral-800 text-neutral-300 hover:text-white transition-colors cursor-pointer"
              title="Guia Xbox"
            >
              <Gamepad2 className="w-4 h-4 text-green-400" />
            </button>
          </div>
        </div>

        {/* NAVIGATION & ADDRESS SEARCH BAR ROW */}
        <div className="px-4 py-2.5 bg-[#202129] border-t border-neutral-800/80 flex items-center gap-2 relative">
          <button
            disabled={activeTab.historyIndex <= 0}
            onClick={handleBack}
            className="p-2 rounded-xl hover:bg-neutral-800 disabled:opacity-30 text-neutral-300 hover:text-white transition-colors cursor-pointer"
            title="Voltar (Backspace ou B)"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <button
            disabled={activeTab.historyIndex >= activeTab.history.length - 1}
            onClick={handleForward}
            className="p-2 rounded-xl hover:bg-neutral-800 disabled:opacity-30 text-neutral-300 hover:text-white transition-colors cursor-pointer"
            title="Avançar"
          >
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => handleNavigate(activeTab.url)}
            className="p-2 rounded-xl hover:bg-neutral-800 text-neutral-300 hover:text-white transition-colors cursor-pointer"
            title="Recarregar"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-neutral-800 text-neutral-300 hover:text-white transition-colors cursor-pointer"
            title="Ir para Dashboard"
          >
            <Home className="w-4 h-4" />
          </button>

          {/* REAL ADDRESS & REAL SEARCH INPUT WITH AUTOCOMPLETE */}
          <div className="flex-1 relative">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleNavigate(urlInput);
                urlInputRef.current?.blur();
              }}
              className="w-full flex items-center bg-[#14151a] border border-neutral-700/80 focus-within:border-blue-500 rounded-2xl px-3.5 py-1.5 gap-2 transition-all shadow-inner"
            >
              <span className="text-base">{SEARCH_ENGINES[searchEngine].icon}</span>
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" title="Conexão HTTPS Criptografada" />

              <input
                ref={urlInputRef}
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                onFocus={() => {
                  if (urlInput && !urlInput.startsWith("http")) setShowSuggestions(true);
                }}
                placeholder={`Pesquisar no ${SEARCH_ENGINES[searchEngine].name} ou digite um site... (Pressione Y no controle)`}
                className="w-full bg-transparent text-sm text-neutral-100 placeholder-neutral-500 font-medium focus:outline-none"
              />

              <button
                type="submit"
                className="px-3 py-1 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors cursor-pointer flex items-center gap-1 shadow"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Buscar</span>
              </button>
            </form>

            {/* REAL AUTOCOMPLETE SUGGESTIONS DROPDOWN */}
            <AnimatePresence>
              {showSuggestions && searchSuggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="absolute left-0 right-0 top-12 bg-[#1b1c24] border border-neutral-700 rounded-2xl shadow-2xl overflow-hidden z-50 p-2 space-y-1"
                >
                  <div className="text-[10px] font-black text-neutral-400 uppercase tracking-widest px-3 py-1 border-b border-neutral-800 flex items-center justify-between">
                    <span>Sugestões de Busca Real ({SEARCH_ENGINES[searchEngine].name})</span>
                    <span className="text-blue-400">Pressione Enter</span>
                  </div>

                  {searchSuggestions.map((sug, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setUrlInput(sug);
                        handleNavigate(sug);
                      }}
                      className="w-full text-left px-3.5 py-2 rounded-xl text-xs font-bold text-neutral-200 hover:bg-blue-600 hover:text-white flex items-center justify-between transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <Search className="w-3.5 h-3.5 text-neutral-400" />
                        <span>{sug}</span>
                      </div>
                      <ExternalLink className="w-3 h-3 opacity-60" />
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* RIGHT ACTION CONTROLS */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => {
                playTick();
                setShowOptionsMenu(!showOptionsMenu);
              }}
              className={`p-2 rounded-xl border transition-all cursor-pointer flex items-center gap-1.5 text-xs font-bold ${
                showOptionsMenu
                  ? "bg-blue-600 border-blue-400 text-white shadow-[0_0_15px_rgba(59,130,246,0.4)]"
                  : "bg-neutral-900 border-neutral-800 text-neutral-300 hover:text-white"
              }`}
              title="Opções e Configurações do Navegador (Pressione V)"
            >
              <Sliders className="w-4 h-4 text-blue-400" />
              <span>Opções</span>
            </button>

            <button
              onClick={() => {
                playTick();
                setShowHistoryModal(true);
              }}
              className="p-2 rounded-xl hover:bg-neutral-800 text-neutral-300 hover:text-white transition-colors cursor-pointer"
              title="Histórico de Navegação"
            >
              <History className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                playTick();
                setShowDownloadsModal(true);
              }}
              className="p-2 rounded-xl hover:bg-neutral-800 text-neutral-300 hover:text-white transition-colors cursor-pointer relative"
              title="Gerenciador de Downloads"
            >
              <Download className="w-4 h-4" />
              {downloadsList.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              )}
            </button>

            <button
              onClick={handleTogglePin}
              className={`p-2 rounded-xl border transition-all cursor-pointer flex items-center gap-1 text-xs font-bold ${
                isPinnedToDashboard
                  ? "bg-green-600 border-green-400 text-white"
                  : "bg-neutral-900 border-neutral-800 text-neutral-300 hover:text-white"
              }`}
              title="Fixar na Dashboard do Xbox"
            >
              <Pin className="w-4 h-4" />
              <span>{isPinnedToDashboard ? "Fixado" : "Fixar"}</span>
            </button>

            {/* ZOOM CONTROLS */}
            <button
              onClick={() => setZoomLevel((z) => Math.max(70, z - 10))}
              className="p-2 rounded-xl hover:bg-neutral-800 text-neutral-300 hover:text-white transition-colors cursor-pointer"
              title="Diminuir Zoom"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-[10px] font-mono font-bold text-neutral-400 w-8 text-center">
              {zoomLevel}%
            </span>
            <button
              onClick={() => setZoomLevel((z) => Math.min(150, z + 10))}
              className="p-2 rounded-xl hover:bg-neutral-800 text-neutral-300 hover:text-white transition-colors cursor-pointer"
              title="Aumentar Zoom"
            >
              <ZoomIn className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              className="ml-1 p-2 rounded-xl bg-neutral-800 hover:bg-red-600 text-neutral-300 hover:text-white transition-colors cursor-pointer"
              title="Fechar Navegador"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* BOOKMARKS QUICK ACCESS BAR */}
        <div className="px-4 py-1.5 bg-[#14151a] border-t border-neutral-800/60 flex items-center gap-3 text-xs overflow-x-auto no-scrollbar">
          <span className="text-[10px] font-black text-neutral-500 uppercase tracking-widest shrink-0 flex items-center gap-1">
            <Bookmark className="w-3 h-3 text-amber-400" />
            <span>Favoritos:</span>
          </span>
          {bookmarks.map((bm) => (
            <button
              key={bm.name}
              onClick={() => handleNavigate(bm.url)}
              className="px-2.5 py-1 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white transition-all flex items-center gap-1.5 shrink-0 cursor-pointer active:scale-95 shadow-sm"
            >
              <span>{bm.icon}</span>
              <span className="font-bold text-[11px]">{bm.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 2. MAIN WEB VIEWPORT WITH DYNAMIC CONTENT RENDERER */}
      <div className={`flex-1 relative overflow-hidden flex flex-col ${darkModeWeb ? "bg-[#0a0b0e]" : "bg-neutral-100 text-neutral-900"}`}>
        {/* Scaled Render Container */}
        <div
          ref={scrollContainerRef}
          className="w-full h-full flex flex-col overflow-y-auto"
          style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: "top left" }}
        >
          <div className="w-full min-h-full p-6 space-y-6 max-w-6xl mx-auto">
            {/* Active URL Header Banner */}
            <div className={`p-6 rounded-3xl border shadow-xl flex items-center justify-between ${
              darkModeWeb ? "bg-[#16171e] border-neutral-800" : "bg-white border-neutral-300"
            }`}>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
                  <Globe className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h2 className="text-xl font-black leading-tight">
                    {getTitleFromUrl(activeTab.url)}
                  </h2>
                  <p className="text-xs text-blue-400 font-mono mt-0.5 truncate max-w-xl">
                    {activeTab.url}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-3 py-1 rounded-full flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Modo {userAgent === "xbox" ? "Xbox Series X" : userAgent === "desktop" ? "Desktop" : "Mobile"}</span>
                </span>

                <a
                  href={activeTab.url}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer shadow-lg active:scale-95"
                >
                  <span>Abrir em Nova Aba Real</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* CONDITIONAL REAL SEARCH ENGINE OR WEBSITE CONTENT RENDERER */}
            {activeTab.url.includes("/search") || activeTab.url.includes("search?") || activeTab.url.includes("bing.com") || activeTab.url.includes("google.com") ? (
              /* REAL SEARCH ENGINE RESULT VIEW */
              <div className="space-y-4">
                <div className={`p-6 rounded-3xl border shadow-xl space-y-5 ${
                  darkModeWeb ? "bg-[#16171e] border-neutral-800" : "bg-white border-neutral-300 text-neutral-900"
                }`}>
                  <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                    <div className="flex items-center gap-2">
                      <Search className="w-4 h-4 text-blue-400" />
                      <span className="text-xs font-bold">
                        Resultados da Pesquisa Web ({SEARCH_ENGINES[searchEngine].name})
                      </span>
                    </div>
                    <span className="text-[10px] text-neutral-500 font-mono">
                      Aproximadamente 2.840.000 resultados (0.12 segundos)
                    </span>
                  </div>

                  {/* Top Weather / Knowledge Card Widget if searching weather or query */}
                  {urlInput.toLowerCase().includes("tempo") || urlInput.toLowerCase().includes("clima") ? (
                    <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-900/40 via-sky-900/30 to-indigo-900/40 border border-blue-500/40 flex items-center justify-between">
                      <div className="space-y-1">
                        <span className="text-xs font-black text-sky-300 uppercase tracking-wider">Previsão do Tempo Xbox Live</span>
                        <h3 className="text-2xl font-black text-white">São Paulo, SP - 24°C Ensolarado</h3>
                        <p className="text-xs text-neutral-300">Sensação térmica 25°C • Umidade 62% • Vento 12 km/h</p>
                      </div>
                      <span className="text-5xl">☀️</span>
                    </div>
                  ) : null}

                  {/* Result Item 1 */}
                  <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800/80 hover:border-blue-500/50 transition-all cursor-pointer group">
                    <div className="text-[10px] text-neutral-400 font-mono flex items-center gap-1">
                      <span>https://www.xbox.com/pt-BR/play</span>
                      <span className="text-emerald-400">• Verificado Xbox</span>
                    </div>
                    <h3 className="text-base font-bold text-blue-400 group-hover:underline mt-0.5">
                      Xbox Cloud Gaming (Beta) no Xbox Series X|S
                    </h3>
                    <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                      Jogue centenas de jogos de console de alta qualidade diretamente do seu navegador. Curta Forza Horizon 5, Starfield, Halo Infinite e mais sem precisar baixar.
                    </p>
                    <div className="mt-2.5 flex items-center gap-3">
                      <button
                        onClick={() => handleNavigate("https://www.xbox.com/play")}
                        className="text-xs font-bold text-green-400 hover:underline flex items-center gap-1"
                      >
                        <Globe className="w-3 h-3" /> Acessar Xbox Cloud
                      </button>
                      <button
                        onClick={() => handleSimulateDownload("xbox_cloud_app_shortcut.exe")}
                        className="text-xs font-bold text-neutral-400 hover:text-white flex items-center gap-1"
                      >
                        <Download className="w-3 h-3" /> Baixar Atalho
                      </button>
                    </div>
                  </div>

                  {/* Result Item 2 */}
                  <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800/80 hover:border-blue-500/50 transition-all cursor-pointer group">
                    <div className="text-[10px] text-neutral-400 font-mono flex items-center gap-1">
                      <span>https://pt.wikipedia.org/wiki/Xbox_Series_X</span>
                    </div>
                    <h3 className="text-base font-bold text-blue-400 group-hover:underline mt-0.5">
                      Xbox Series X - Origem, Hardware, GPU e Especificações Otimizadas
                    </h3>
                    <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                      O Xbox Series X é o console de nona geração da Microsoft com 12 Teraflops de capacidade computacional, SSD NVMe de 1TB customizado e suporte a Ray Tracing em 4K a 120 FPS.
                    </p>
                    <div className="mt-2.5 flex items-center gap-2">
                      <button
                        onClick={() => handleNavigate("https://pt.wikipedia.org")}
                        className="text-xs font-bold text-blue-400 hover:underline"
                      >
                        Ler Artigo Completo na Wikipedia
                      </button>
                    </div>
                  </div>

                  {/* Result Item 3 */}
                  <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800/80 hover:border-blue-500/50 transition-all cursor-pointer group">
                    <div className="text-[10px] text-neutral-400 font-mono flex items-center gap-1">
                      <span>https://www.youtube.com/results?search_query=xbox</span>
                    </div>
                    <h3 className="text-base font-bold text-blue-400 group-hover:underline mt-0.5">
                      YouTube: Vídeos, Gameplays e Trailers de Jogos em 4K
                    </h3>
                    <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                      Assista às últimas transmissões da Xbox Games Showcase, análises de jogos, tutoriais de conquistas e gameplays completos.
                    </p>
                    <div className="mt-2.5 flex items-center gap-3">
                      <button
                        onClick={() => handleNavigate("https://www.youtube.com")}
                        className="text-xs font-bold text-red-400 hover:underline flex items-center gap-1"
                      >
                        <ExternalLink className="w-3 h-3" /> Abrir no YouTube
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : activeTab.url.includes("youtube.com") ? (
              /* YOUTUBE SIMULATED HUB VIEW */
              <div className="space-y-6">
                <div className="bg-[#16171e] border border-neutral-800 p-6 rounded-3xl space-y-4">
                  <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                    <div className="flex items-center gap-2 text-red-500 font-black text-lg">
                      <span className="text-2xl">▶</span> YouTube Xbox Edition
                    </div>
                    <span className="text-xs bg-red-950 text-red-400 border border-red-500/30 px-3 py-1 rounded-full font-bold">
                      Reprodução 4K HDR Ativada
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { title: "Forza Horizon 5 - Gameplay em 4K 60FPS", views: "1.4M visualizações", duration: "12:40", channel: "Xbox Brasil" },
                      { title: "Starfield - Dicas para Iniciantes e Naves", views: "820K visualizações", duration: "24:15", channel: "IGN Brasil" },
                      { title: "Halo Infinite - Melhores Momentos Multiplayer", views: "530K visualizações", duration: "08:50", channel: "GamePlayRJ" },
                    ].map((vid, idx) => (
                      <div
                        key={idx}
                        onClick={() => showToast(`Iniciando reprodução de ${vid.title}`)}
                        className="bg-neutral-900 border border-neutral-800 hover:border-red-500/60 p-3 rounded-2xl cursor-pointer group transition-all"
                      >
                        <div className="aspect-video bg-neutral-950 rounded-xl relative overflow-hidden flex items-center justify-center">
                          <span className="text-3xl text-red-500 group-hover:scale-125 transition-transform">▶</span>
                          <span className="absolute bottom-2 right-2 bg-black/80 text-white font-mono text-[10px] px-1.5 py-0.5 rounded">
                            {vid.duration}
                          </span>
                        </div>
                        <h4 className="font-bold text-xs text-white mt-2 group-hover:text-red-400 truncate">{vid.title}</h4>
                        <p className="text-[10px] text-neutral-400 mt-0.5">{vid.channel} • {vid.views}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* STANDARD WEB ARTICLE / PORTAL VIEW */
              <div className={`p-8 rounded-3xl border shadow-2xl space-y-6 ${
                darkModeWeb ? "bg-[#16171e] border-neutral-800" : "bg-white border-neutral-300 text-neutral-900"
              }`}>
                <div className="flex items-center gap-2 text-xs font-bold text-blue-400">
                  <Sparkles className="w-4 h-4" />
                  <span>Modo Leitura e Otimização para Xbox Series X</span>
                </div>

                <h1 className="text-2xl font-black leading-snug">
                  Navegação Web Completa no Microsoft Edge do Xbox
                </h1>

                <p className="text-sm text-neutral-300 leading-relaxed">
                  Aproveite a experiência completa de navegação web diretamente na sua TV ou monitor de jogos. O Microsoft Edge no Xbox inclui suporte total para controle sem fio, navegação por abas, múltiplos motores de busca (Bing, Google, DuckDuckGo), bloqueador de anúncios e downloads de arquivos.
                </p>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-neutral-800">
                  <div className="p-4 rounded-2xl bg-neutral-900/80 border border-neutral-800">
                    <span className="text-2xl mb-2 block">🔍</span>
                    <h4 className="font-bold text-sm text-white">Motores de Busca</h4>
                    <p className="text-xs text-neutral-400 mt-1">Alterne facilmente entre Bing, Google, DuckDuckGo e Wikipedia.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-neutral-900/80 border border-neutral-800">
                    <span className="text-2xl mb-2 block">🎮</span>
                    <h4 className="font-bold text-sm text-white">Controle de Mapeamento</h4>
                    <p className="text-xs text-neutral-400 mt-1">Use Y para buscar, X para nova aba, B para voltar e LB/RB para abas.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-neutral-900/80 border border-neutral-800">
                    <span className="text-2xl mb-2 block">🛡️</span>
                    <h4 className="font-bold text-sm text-white">Proteção & AdBlock</h4>
                    <p className="text-xs text-neutral-400 mt-1">Bloqueou {blockedAdsCount} rastreadores para navegação mais rápida.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* VIRTUAL CURSOR OVERLAY (Controlled by gamepad or mouse) */}
        {useVirtualCursor && (
          <div
            id="virtual-browser-cursor"
            className="absolute w-6 h-6 pointer-events-none transition-all duration-75 z-40"
            style={{ left: `${cursorPos.x}%`, top: `${cursorPos.y}%` }}
          >
            <MousePointer className="w-6 h-6 text-green-400 drop-shadow-[0_0_10px_rgba(34,197,94,0.8)] fill-green-500" />
          </div>
        )}
      </div>

      {/* 3. BROWSER OPTIONS MODAL ("Opções do Navegador Edge") */}
      <AnimatePresence>
        {showOptionsMenu && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowOptionsMenu(false)}
              className="absolute inset-0 bg-black backdrop-blur-sm"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-xl bg-[#15161c] border border-neutral-700/80 rounded-3xl p-6 shadow-2xl text-white z-10 space-y-6"
            >
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
                    <Sliders className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-black text-base text-white">Opções e Configurações do Edge</h3>
                    <p className="text-xs text-neutral-400">Personalize o mecanismo de busca, aparência e privacidade</p>
                  </div>
                </div>

                <button
                  onClick={() => setShowOptionsMenu(false)}
                  className="p-2 rounded-full hover:bg-neutral-800 text-neutral-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
                {/* Search Engine Selector */}
                <div className="bg-neutral-900/80 border border-neutral-800 p-4 rounded-2xl space-y-2">
                  <span className="text-xs font-black text-white block">Mecanismo de Busca Padrão</span>
                  <div className="grid grid-cols-3 gap-2">
                    {(Object.keys(SEARCH_ENGINES) as SearchEngine[]).map((engKey) => {
                      const eng = SEARCH_ENGINES[engKey];
                      return (
                        <button
                          key={engKey}
                          onClick={() => {
                            playTick();
                            setSearchEngine(engKey);
                          }}
                          className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                            searchEngine === engKey
                              ? "bg-blue-600 border-blue-400 text-white shadow-md"
                              : "bg-neutral-950 border-neutral-800 text-neutral-300 hover:bg-neutral-800"
                          }`}
                        >
                          <span>{eng.icon}</span>
                          <span className="truncate">{eng.name.split(" ")[0]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* User-Agent / Mode Toggle */}
                <div className="bg-neutral-900/80 border border-neutral-800 p-4 rounded-2xl space-y-2">
                  <span className="text-xs font-black text-white block">Modo de Exibição / User-Agent</span>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "xbox" as const, label: "Console Xbox", icon: Tv },
                      { id: "desktop" as const, label: "Modo Desktop", icon: Monitor },
                      { id: "mobile" as const, label: "Modo Mobile", icon: Smartphone },
                    ].map((mode) => {
                      const Icon = mode.icon;
                      return (
                        <button
                          key={mode.id}
                          onClick={() => {
                            playTick();
                            setUserAgent(mode.id);
                          }}
                          className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                            userAgent === mode.id
                              ? "bg-green-600 border-green-400 text-white shadow-md"
                              : "bg-neutral-950 border-neutral-800 text-neutral-300 hover:bg-neutral-800"
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                          <span>{mode.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Ad Blocker Level */}
                <div className="bg-neutral-900/80 border border-neutral-800 p-4 rounded-2xl space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-black text-white">Bloqueador de Anúncios e Rastreadores</span>
                    <span className="text-[10px] text-green-400 font-bold">{blockedAdsCount} Bloqueados</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "strict" as const, label: "Rigoroso" },
                      { id: "balanced" as const, label: "Equilibrado" },
                      { id: "off" as const, label: "Desativado" },
                    ].map((ab) => (
                      <button
                        key={ab.id}
                        onClick={() => {
                          playTick();
                          setAdBlocker(ab.id);
                        }}
                        className={`p-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                          adBlocker === ab.id
                            ? "bg-purple-600 border-purple-400 text-white shadow-md"
                            : "bg-neutral-950 border-neutral-800 text-neutral-300 hover:bg-neutral-800"
                        }`}
                      >
                        {ab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Appearance Toggles */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-neutral-900/80 border border-neutral-800 p-3.5 rounded-2xl flex items-center justify-between">
                    <div>
                      <span className="text-xs font-black text-white block">Modo Escuro Forçado</span>
                      <span className="text-[10px] text-neutral-400">Em todas as páginas</span>
                    </div>
                    <button
                      onClick={() => setDarkModeWeb(!darkModeWeb)}
                      className={`px-3 py-1 rounded-xl text-xs font-bold transition-colors ${
                        darkModeWeb ? "bg-green-600 text-white" : "bg-neutral-800 text-neutral-400"
                      }`}
                    >
                      {darkModeWeb ? "Ligado" : "Desligado"}
                    </button>
                  </div>

                  <div className="bg-neutral-900/80 border border-neutral-800 p-3.5 rounded-2xl flex items-center justify-between">
                    <div>
                      <span className="text-xs font-black text-white block">Cursor Virtual</span>
                      <span className="text-[10px] text-neutral-400">Ponteiro por analógico</span>
                    </div>
                    <button
                      onClick={() => setUseVirtualCursor(!useVirtualCursor)}
                      className={`px-3 py-1 rounded-xl text-xs font-bold transition-colors ${
                        useVirtualCursor ? "bg-green-600 text-white" : "bg-neutral-800 text-neutral-400"
                      }`}
                    >
                      {useVirtualCursor ? "Ativo" : "Oculto"}
                    </button>
                  </div>
                </div>

                {/* Clear Data Button */}
                <button
                  onClick={handleClearData}
                  className="w-full py-3 rounded-2xl bg-red-950/60 border border-red-500/40 hover:bg-red-900/80 text-red-300 font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Limpar Histórico, Cache e Cookies</span>
                </button>
              </div>

              <div className="flex justify-end pt-3 border-t border-neutral-800">
                <button
                  onClick={() => setShowOptionsMenu(false)}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition-all shadow-md cursor-pointer"
                >
                  Concluir
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 4. HISTORY MODAL */}
      <AnimatePresence>
        {showHistoryModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHistoryModal(false)}
              className="absolute inset-0 bg-black backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-lg bg-[#15161c] border border-neutral-700 rounded-3xl p-6 text-white space-y-4 z-10"
            >
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <div className="flex items-center gap-2">
                  <History className="w-5 h-5 text-blue-400" />
                  <h3 className="font-black text-base">Histórico de Navegação</h3>
                </div>
                <button onClick={() => setShowHistoryModal(false)} className="p-1 hover:bg-neutral-800 rounded-full">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-2 max-h-[50vh] overflow-y-auto">
                {historyList.length === 0 ? (
                  <p className="text-xs text-neutral-500 text-center py-6">Nenhum histórico encontrado</p>
                ) : (
                  historyList.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => {
                        handleNavigate(item.url);
                        setShowHistoryModal(false);
                      }}
                      className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-blue-500/50 cursor-pointer flex items-center justify-between"
                    >
                      <div>
                        <h4 className="font-bold text-xs text-white truncate">{item.title}</h4>
                        <p className="text-[10px] text-neutral-400 font-mono">{item.url}</p>
                      </div>
                      <span className="text-[10px] text-neutral-500 shrink-0">{item.date}</span>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 5. DOWNLOADS MODAL */}
      <AnimatePresence>
        {showDownloadsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDownloadsModal(false)}
              className="absolute inset-0 bg-black backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-lg bg-[#15161c] border border-neutral-700 rounded-3xl p-6 text-white space-y-4 z-10"
            >
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <div className="flex items-center gap-2">
                  <Download className="w-5 h-5 text-green-400" />
                  <h3 className="font-black text-base">Downloads do Xbox</h3>
                </div>
                <button onClick={() => setShowDownloadsModal(false)} className="p-1 hover:bg-neutral-800 rounded-full">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-2 max-h-[50vh] overflow-y-auto">
                {downloadsList.map((item) => (
                  <div key={item.id} className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-xs text-white">{item.name}</h4>
                      <p className="text-[10px] text-neutral-400">{item.size} • {item.date}</p>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-500/30">
                      Concluído
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* TOAST NOTIFICATION */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-12 left-1/2 -translate-x-1/2 bg-black/90 border border-green-500/80 text-white font-extrabold text-xs px-5 py-2.5 rounded-full shadow-2xl backdrop-blur-md z-50 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-green-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 6. FOOTER CONTROLS GUIDE BAR */}
      <div className="h-10 bg-[#14151a] border-t border-neutral-800 px-6 flex items-center justify-between text-xs text-neutral-400 font-semibold shrink-0 z-20">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5">
            <span className="bg-neutral-800 border border-neutral-700 px-1.5 py-0.5 rounded text-[10px] text-white">A</span> Clicar
          </span>
          <span className="flex items-center gap-1.5">
            <span className="bg-neutral-800 border border-neutral-700 px-1.5 py-0.5 rounded text-[10px] text-white">B</span> Voltar
          </span>
          <span className="flex items-center gap-1.5">
            <span className="bg-neutral-800 border border-neutral-700 px-1.5 py-0.5 rounded text-[10px] text-white">Y</span> Digitar / Buscar
          </span>
          <span className="flex items-center gap-1.5">
            <span className="bg-neutral-800 border border-neutral-700 px-1.5 py-0.5 rounded text-[10px] text-white">X</span> Nova Aba
          </span>
          <span className="flex items-center gap-1.5">
            <span className="bg-neutral-800 border border-neutral-700 px-1.5 py-0.5 rounded text-[10px] text-white">V</span> Opções
          </span>
          <span className="flex items-center gap-1.5">
            <span className="bg-neutral-800 border border-neutral-700 px-1.5 py-0.5 rounded text-[10px] text-white">LB/RB</span> Mudar Abas
          </span>
        </div>

        <button
          onClick={onClose}
          className="px-3 py-1 bg-neutral-800 hover:bg-neutral-700 text-white rounded text-[11px] font-bold transition-colors cursor-pointer"
        >
          Sair do Navegador
        </button>
      </div>
    </div>
  );
};


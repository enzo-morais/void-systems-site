"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import "./combo-video.css";

/** Evento global: quando um vídeo começa, os outros se pausam. */
const PLAY_EVENT = "combo-video-play";
/** Quantas vezes tenta de novo sozinho antes de mostrar só a capa. */
const AUTO_RETRIES = 1;

interface ComboVideoProps {
  comboId: string;
  /** Nome do combo, usado nos textos de acessibilidade (ex.: "DayZ"). */
  name: string;
  src: string;
  poster: string;
}

/**
 * Prévia em vídeo de um combo (vertical 9:16, com narração).
 *  - Nunca toca sozinho: a capa e um botão de play grande ficam por cima até a pessoa clicar.
 *  - O botão de play volta sempre que o vídeo não está tocando (pausa, fim, play recusado); enquanto carrega, aparece um indicador.
 *  - Carregamento lento: o arquivo só é baixado ao clicar em play; quando o quadro chega perto da tela, só os metadados.
 *  - Ao tocar um vídeo, os outros pausam; ao sair da tela, ele pausa.
 *  - Erro de rede: tenta de novo sozinho; se continuar falhando, mostra a capa, "Tentar de novo" e um link direto para o arquivo.
 */
export function ComboVideo({ comboId, name, src, poster }: ComboVideoProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const engagedRef = useRef(false);
  const retriesRef = useRef(0);
  const [engaged, setEngaged] = useState(false); // já pediu play alguma vez: aparecem os controles nativos
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false); // pediu play e ainda não saiu um quadro
  const [failed, setFailed] = useState<null | { code?: number }>(null);
  const [posterFailed, setPosterFailed] = useState(false);
  const [attempt, setAttempt] = useState(0); // muda a key do <video> para recriá-lo no "Tentar de novo"

  // perto de entrar na tela: só os metadados (poucos KB); o vídeo inteiro só baixa no play
  useEffect(() => {
    const root = rootRef.current;
    const video = videoRef.current;
    if (!root || !video) return;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        // só antes de qualquer interação: nunca recarrega um vídeo que a pessoa já mandou tocar
        if (!engagedRef.current && video.preload === "none" && video.paused) {
          video.preload = "metadata";
          video.load();
        }
      },
      { rootMargin: "600px 0px" },
    );
    near.observe(root);

    // saiu da tela: pausa
    const visible = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && !video.paused) video.pause();
    }, { threshold: 0.2 });
    visible.observe(root);

    // outro vídeo começou: pausa este
    const onOtherPlay = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== comboId && !video.paused) video.pause();
    };
    window.addEventListener(PLAY_EVENT, onOtherPlay);

    return () => {
      near.disconnect();
      visible.disconnect();
      window.removeEventListener(PLAY_EVENT, onOtherPlay);
    };
  }, [comboId, attempt]);

  function start() {
    const video = videoRef.current;
    if (!video) return;
    engagedRef.current = true;
    setEngaged(true);
    setLoading(true);
    video.play().catch(() => {
      // o navegador recusou: o botão de play continua aparecendo e os controles nativos ficam disponíveis
      setLoading(false);
    });
    video.focus();
  }

  function handleError() {
    const video = videoRef.current;
    const code = video?.error?.code;
    console.warn(`[combo-video] ${comboId}: erro ${code ?? "?"} ${video?.error?.message ?? ""}`.trim());
    setLoading(false);
    setPlaying(false);
    if (retriesRef.current < AUTO_RETRIES && video) {
      retriesRef.current += 1;
      window.setTimeout(() => {
        video.load();
        if (engagedRef.current) video.play().catch(() => setLoading(false));
      }, 1200);
      return;
    }
    setFailed({ code });
  }

  function retry() {
    retriesRef.current = 0;
    engagedRef.current = false;
    setFailed(null);
    setEngaged(false);
    setPlaying(false);
    setLoading(false);
    setAttempt((n) => n + 1);
  }

  // vídeo indisponível: capa + "Tentar de novo" + link direto (o quadro mantém o tamanho 9:16)
  if (failed) {
    return (
      <div ref={rootRef} className="cv cv--failed" data-error={failed.code ?? ""} role="group" aria-label={`Prévia do combo ${name}: vídeo indisponível no momento`}>
        {!posterFailed && <img src={poster} alt="" className="cv-poster" onError={() => setPosterFailed(true)} />}
        <div className="cv-fail">
          <p>Não foi possível carregar o vídeo.</p>
          <div className="cv-fail-actions">
            <button type="button" onClick={retry}>
              Tentar de novo
            </button>
            <a href={src} target="_blank" rel="noopener noreferrer">
              Abrir em outra aba
            </a>
          </div>
        </div>
      </div>
    );
  }

  const showPlay = !playing && !loading;

  return (
    <div ref={rootRef} className={`cv ${engaged ? "cv--engaged" : "cv--idle"}`} aria-busy={loading || undefined}>
      <video
        key={attempt}
        ref={videoRef}
        className="cv-video"
        src={src}
        poster={poster}
        preload="none"
        playsInline
        controls
        tabIndex={0}
        aria-label={`Prévia do combo ${name}`}
        onPlay={() => {
          setPlaying(true);
          window.dispatchEvent(new CustomEvent<string>(PLAY_EVENT, { detail: comboId }));
        }}
        onPlaying={() => {
          retriesRef.current = 0;
          setLoading(false);
        }}
        onWaiting={() => setLoading(true)}
        onCanPlay={() => setLoading(false)}
        onPause={() => {
          setPlaying(false);
          setLoading(false);
        }}
        onEnded={() => {
          setPlaying(false);
          setLoading(false);
        }}
        onError={handleError}
      />
      {loading && (
        <div className="cv-loading" role="status">
          <span className="cv-spinner" aria-hidden="true" />
          <span className="sr-only">Carregando a prévia do combo {name}</span>
        </div>
      )}
      {showPlay && (
        <button type="button" className="cv-play" onClick={start} aria-label={engaged ? `Continuar a prévia do combo ${name}` : `Reproduzir a prévia do combo ${name}`}>
          <span className="cv-play-btn">
            <Play aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  );
}

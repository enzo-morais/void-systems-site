"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import "./combo-video.css";

/** Evento global: quando um vídeo começa, os outros se pausam. */
const PLAY_EVENT = "combo-video-play";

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
 *  - Carregamento lento: o arquivo só é baixado ao clicar em play; quando o quadro chega perto da tela, só os metadados.
 *  - Ao tocar um vídeo, os outros pausam; ao sair da tela, ele pausa.
 *  - Se o vídeo não carregar, fica só a capa, sem quebrar o layout.
 */
export function ComboVideo({ comboId, name, src, poster }: ComboVideoProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [engaged, setEngaged] = useState(false); // já tocou alguma vez: some o botão e aparecem os controles
  const [ended, setEnded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);

  // perto de entrar na tela: só os metadados (poucos KB); o vídeo inteiro só baixa no play
  useEffect(() => {
    const root = rootRef.current;
    const video = videoRef.current;
    if (!root || !video) return;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        if (video.preload === "none" && video.paused) {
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
  }, [comboId]);

  function start() {
    const video = videoRef.current;
    if (!video) return;
    setEngaged(true);
    setEnded(false);
    video.play().catch(() => {
      /* o navegador recusou o play: os controles nativos continuam disponíveis */
    });
    video.focus();
  }

  // vídeo indisponível: só a capa (o quadro mantém o tamanho 9:16)
  if (failed) {
    return (
      <div ref={rootRef} className="cv cv--failed" role="img" aria-label={`Prévia do combo ${name} (vídeo indisponível no momento)`}>
        {!posterFailed && <img src={poster} alt="" className="cv-poster" onError={() => setPosterFailed(true)} />}
      </div>
    );
  }

  return (
    <div ref={rootRef} className={`cv ${engaged ? "cv--engaged" : "cv--idle"}`}>
      <video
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
          setEngaged(true);
          setEnded(false);
          window.dispatchEvent(new CustomEvent<string>(PLAY_EVENT, { detail: comboId }));
        }}
        onEnded={() => setEnded(true)}
        onError={() => setFailed(true)}
      />
      {(!engaged || ended) && (
        <button type="button" className="cv-play" onClick={start} aria-label={ended ? `Ver de novo a prévia do combo ${name}` : `Reproduzir a prévia do combo ${name}`}>
          <span className="cv-play-btn">
            <Play aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  );
}

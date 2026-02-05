import { useEffect, useRef } from "react";

const AudioManager = () => {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const ambientNodesRef = useRef<{ stop: () => void } | null>(null);
  const bottomTriggeredRef = useRef(false);
  const lastBottomTimeRef = useRef(0);

  const ensureContext = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContext();
      const master = audioCtxRef.current.createGain();
      master.gain.value = 0.12;
      master.connect(audioCtxRef.current.destination);
      masterGainRef.current = master;
    }

    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }
  };

  const playClick = () => {
    ensureContext();
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (!ctx || !master) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.value = 520;

    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.1);

    osc.connect(gain).connect(master);
    osc.start();
    osc.stop(ctx.currentTime + 0.12);
  };

  const playWelcome = () => {
    ensureContext();
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (!ctx || !master) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(440, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(660, ctx.currentTime + 0.2);

    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);

    osc.connect(gain).connect(master);
    osc.start();
    osc.stop(ctx.currentTime + 0.4);
  };

  const playHero = () => {
    ensureContext();
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (!ctx || !master) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(990, ctx.currentTime + 0.25);

    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);

    osc.connect(gain).connect(master);
    osc.start();
    osc.stop(ctx.currentTime + 0.4);
  };

  const playBeneficiaries = () => {
    ensureContext();
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (!ctx || !master) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(520, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.3);

    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.16, ctx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.4);

    osc.connect(gain).connect(master);
    osc.start();
    osc.stop(ctx.currentTime + 0.45);
  };

  const playBottom = () => {
    ensureContext();
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (!ctx || !master) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(220, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.4);

    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.5);

    osc.connect(gain).connect(master);
    osc.start();
    osc.stop(ctx.currentTime + 0.55);
  };

  const startAmbient = () => {
    if (ambientNodesRef.current) return;
    ensureContext();
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (!ctx || !master) return;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const ambientGain = ctx.createGain();

    osc1.type = "sine";
    osc1.frequency.value = 110;
    osc2.type = "triangle";
    osc2.frequency.value = 220;

    lfo.type = "sine";
    lfo.frequency.value = 0.05;
    lfoGain.gain.value = 15;

    filter.type = "lowpass";
    filter.frequency.value = 900;

    ambientGain.gain.value = 0.05;

    lfo.connect(lfoGain);
    lfoGain.connect(osc2.detune);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(ambientGain).connect(master);

    osc1.start();
    osc2.start();
    lfo.start();

    ambientNodesRef.current = {
      stop: () => {
        osc1.stop();
        osc2.stop();
        lfo.stop();
      },
    };
  };

  useEffect(() => {
    const handleFirstInteraction = () => {
      startAmbient();
      playClick();
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    };

    const handleClick = () => playClick();

    const handleWelcome = () => playWelcome();
    const handleHero = () => playHero();
    const handleBeneficiaries = () => playBeneficiaries();

    const handleScroll = () => {
      const scrolledToBottom =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 80;
      const now = Date.now();

      if (scrolledToBottom && (!bottomTriggeredRef.current || now - lastBottomTimeRef.current > 6000)) {
        bottomTriggeredRef.current = true;
        lastBottomTimeRef.current = now;
        playBottom();
      }

      if (!scrolledToBottom) {
        bottomTriggeredRef.current = false;
      }
    };

    window.addEventListener("pointerdown", handleFirstInteraction, { once: true });
    window.addEventListener("keydown", handleFirstInteraction, { once: true });
    window.addEventListener("click", handleClick);
    window.addEventListener("audio:welcome", handleWelcome as EventListener);
    window.addEventListener("audio:hero", handleHero as EventListener);
    window.addEventListener("audio:beneficiaries", handleBeneficiaries as EventListener);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("click", handleClick);
      window.removeEventListener("audio:welcome", handleWelcome as EventListener);
      window.removeEventListener("audio:hero", handleHero as EventListener);
      window.removeEventListener("audio:beneficiaries", handleBeneficiaries as EventListener);
      window.removeEventListener("scroll", handleScroll);
      ambientNodesRef.current?.stop();
      audioCtxRef.current?.close();
    };
  }, []);

  return null;
};

export default AudioManager;

import { useEffect, useRef, useState } from 'react';
import { DIFFICULTIES, TIMER_OPTIONS, WORD_LISTS } from './words';
import './App.css';

const MISS_PENALTY = 5;

function formatTime(totalSeconds) {
  const clamped = Math.max(0, Math.ceil(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatNumber(value) {
  return Math.round(value).toLocaleString('en-US');
}

function lerpAngle(current, target, factor) {
  let diff = target - current;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * factor;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export default function App() {
  const [phase, setPhase] = useState('setup'); // 'setup' | 'playing' | 'finished'
  const [playerName, setPlayerName] = useState('');
  const [nameError, setNameError] = useState(false);
  const [duration, setDuration] = useState(180);
  const [difficulty, setDifficulty] = useState('medium');
  const [errorFlash, setErrorFlash] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  const [hud, setHud] = useState({
    timeRemaining: 180,
    score: 0,
    wordsTyped: 0,
    missedWords: 0,
  });

  const [result, setResult] = useState(null);

  const canvasRef = useRef(null);
  const nameInputRef = useRef(null);
  const mobileInputRef = useRef(null);
  const flashTimerRef = useRef(null);
  const phaseRef = useRef('setup');
  const configRef = useRef({ playerName: '', duration: 180, difficulty: 'medium' });

  const engineRef = useRef({
    width: window.innerWidth,
    height: window.innerHeight,
    hudHeight: 64,
    shipY: window.innerHeight - 42,
    breachY: window.innerHeight - 88,

    timeRemaining: 180,
    elapsed: 0,
    lastShownSecond: 180,
    spawnTimer: 0.3,

    baseScore: 0,
    wordsTyped: 0,
    missedWords: 0,
    correctKeystrokes: 0,
    errors: 0,

    targetId: null,
    nextWordId: 1,
    words: [],
    recentWords: [],
    lasers: [],
    particles: [],
    shockwaves: [],
    popups: [],
    stars: [],

    shipAngle: -Math.PI / 2,
    muzzleFlash: 0,
    shakeMag: 0,
    lastFrameTime: 0,
  });

  phaseRef.current = phase;

  useEffect(() => {
    setIsTouch(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  const triggerRedFlash = (ms = 140) => {
    setErrorFlash(true);
    window.clearTimeout(flashTimerRef.current);
    flashTimerRef.current = window.setTimeout(() => {
      setErrorFlash(false);
    }, ms);
  };

  useEffect(() => {
    return () => window.clearTimeout(flashTimerRef.current);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const eng = engineRef.current;

    const getFontSize = () => {
      if (eng.width < 520) return 15;
      if (eng.width < 900) return 17;
      return 19;
    };

    const getWordBox = (wordObj) => {
      const fontSize = getFontSize();
      ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;
      const textWidth = ctx.measureText(wordObj.remaining).width;
      return {
        fontSize,
        textWidth,
        boxW: textWidth + 24,
        boxH: fontSize + 12,
      };
    };

    const createStars = () => {
      const count = Math.min(170, Math.max(65, Math.floor((eng.width * eng.height) / 9800)));
      eng.stars = Array.from({ length: count }, () => {
        const layer = Math.random();
        return {
          x: Math.random() * eng.width,
          y: Math.random() * eng.height,
          speed: layer < 0.6 ? 12 + Math.random() * 14 : layer < 0.9 ? 26 + Math.random() * 18 : 42 + Math.random() * 24,
          radius: layer < 0.6 ? 0.7 + Math.random() * 0.5 : 1.0 + Math.random() * 0.85,
          alpha: layer < 0.6 ? 0.22 + Math.random() * 0.3 : 0.38 + Math.random() * 0.38,
          color: layer >= 0.9 && Math.random() < 0.45 ? '#00f5ff' : '#f8fafc',
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 1 + Math.random() * 2,
        };
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      eng.width = window.innerWidth;
      eng.height = window.innerHeight;
      canvas.width = Math.round(eng.width * dpr);
      canvas.height = Math.round(eng.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      eng.hudHeight = eng.width <= 780 ? 78 : 64;
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      eng.shipY = eng.height - (coarse ? 78 : 42);
      eng.breachY = eng.shipY - 46;

      for (const w of eng.words) {
        const { boxW } = getWordBox(w);
        const minX = boxW / 2 + 18;
        const maxX = Math.max(minX, eng.width - boxW / 2 - 18);
        w.x = Math.min(Math.max(w.x, minX), maxX);
      }

      if (eng.stars.length === 0) {
        createStars();
      } else {
        for (const s of eng.stars) {
          if (s.x > eng.width) s.x = Math.random() * eng.width;
          if (s.y > eng.height) s.y = Math.random() * eng.height;
        }
      }
    };

    const pickWordText = () => {
      const bank = WORD_LISTS[configRef.current.difficulty] || WORD_LISTS.medium;
      const activeFirst = new Set(eng.words.map((w) => w.remaining[0]).filter(Boolean));
      const activeTexts = new Set(eng.words.map((w) => w.original));
      const recent = new Set(eng.recentWords);

      let candidates = bank.filter(
        (w) => !activeTexts.has(w) && !recent.has(w) && !activeFirst.has(w[0])
      );
      if (candidates.length < 4) {
        candidates = bank.filter((w) => !activeTexts.has(w) && !activeFirst.has(w[0]));
      }
      if (candidates.length === 0) {
        candidates = bank.filter((w) => !activeTexts.has(w));
      }
      if (candidates.length === 0) {
        return bank[Math.floor(Math.random() * bank.length)];
      }

      const chosen = candidates[Math.floor(Math.random() * candidates.length)];
      eng.recentWords.push(chosen);
      if (eng.recentWords.length > 32) eng.recentWords.shift();
      return chosen;
    };

    const spawnWord = () => {
      const diff = DIFFICULTIES[configRef.current.difficulty] || DIFFICULTIES.medium;
      const progress = Math.min(1, eng.elapsed / Math.max(1, configRef.current.duration));
      const heightScale = Math.max(0.76, Math.min(1.25, eng.height / 720));
      const speed = (diff.baseSpeed + progress * diff.maxSpeedBoost) * (0.9 + Math.random() * 0.2) * heightScale;
      const text = pickWordText();

      const wordObj = {
        id: eng.nextWordId++,
        original: text,
        remaining: text,
        x: eng.width / 2,
        y: eng.hudHeight - 24,
        speed,
        hitFlash: 0,
        errorFlash: 0,
        spawnFade: 0,
      };

      const { boxW } = getWordBox(wordObj);
      const margin = Math.min(48, Math.max(18, eng.width * 0.04));
      const minX = boxW / 2 + margin;
      const maxX = Math.max(minX, eng.width - boxW / 2 - margin);

      let bestX = minX + Math.random() * (maxX - minX);
      let bestOverlap = Infinity;
      for (let attempt = 0; attempt < 16; attempt += 1) {
        const candidateX = minX + Math.random() * (maxX - minX);
        let overlap = 0;
        for (const other of eng.words) {
          if (other.y < eng.hudHeight + 130) {
            const otherBox = getWordBox(other);
            const minDist = (boxW + otherBox.boxW) / 2 + 18;
            const dx = Math.abs(candidateX - other.x);
            if (dx < minDist) overlap += minDist - dx;
          }
        }
        if (overlap === 0) {
          bestX = candidateX;
          break;
        }
        if (overlap < bestOverlap) {
          bestOverlap = overlap;
          bestX = candidateX;
        }
      }

      wordObj.x = bestX;
      eng.words.push(wordObj);
    };

    const spawnParticles = (x, y, count, palette, speedRange, sizeRange, lifeRange) => {
      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const spd = speedRange[0] + Math.random() * (speedRange[1] - speedRange[0]);
        const life = lifeRange[0] + Math.random() * (lifeRange[1] - lifeRange[0]);
        eng.particles.push({
          x,
          y,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd,
          size: sizeRange[0] + Math.random() * (sizeRange[1] - sizeRange[0]),
          color: palette[Math.floor(Math.random() * palette.length)],
          life,
          maxLife: life,
        });
      }
    };

    const pushHud = () => {
      setHud({
        timeRemaining: eng.timeRemaining,
        score: eng.baseScore - eng.missedWords * MISS_PENALTY,
        wordsTyped: eng.wordsTyped,
        missedWords: eng.missedWords,
      });
    };

    const finishGame = () => {
      phaseRef.current = 'finished';
      eng.timeRemaining = 0;
      const totalSeconds = configRef.current.duration;
      const minutes = Math.max(totalSeconds, 1) / 60;
      const totalKeys = eng.correctKeystrokes + eng.errors;
      const penaltyPoints = eng.missedWords * MISS_PENALTY;
      const netScore = eng.baseScore - penaltyPoints;
      const wpm = Math.round(eng.correctKeystrokes / 5 / minutes);
      const accuracy = totalKeys === 0 ? 100 : (eng.correctKeystrokes / totalKeys) * 100;

      setHud({
        timeRemaining: 0,
        score: netScore,
        wordsTyped: eng.wordsTyped,
        missedWords: eng.missedWords,
      });

      setResult({
        playerName: configRef.current.playerName,
        difficultyLabel: DIFFICULTIES[configRef.current.difficulty].label,
        durationLabel: formatTime(totalSeconds),
        baseScore: eng.baseScore,
        wordsTyped: eng.wordsTyped,
        missedWords: eng.missedWords,
        penaltyPoints,
        netScore,
        wpm,
        accuracy: accuracy.toFixed(1),
      });

      setPhase('finished');
    };

    const getLockedWord = () => {
      if (eng.targetId === null) return null;
      const found = eng.words.find((w) => w.id === eng.targetId);
      if (!found) {
        eng.targetId = null;
        return null;
      }
      return found;
    };

    const handleTypedChar = (rawChar) => {
      if (phaseRef.current !== 'playing') return;
      const ch = rawChar.toLowerCase();
      if (!/^[a-z]$/.test(ch)) return;

      let target = getLockedWord();
      if (!target) {
        let best = null;
        for (const w of eng.words) {
          if (w.remaining[0] === ch && w.y >= eng.hudHeight - 28) {
            if (!best || w.y > best.y) best = w;
          }
        }
        if (!best) {
          eng.errors += 1;
          eng.shakeMag = Math.max(eng.shakeMag, 6);
          triggerRedFlash(110);
          return;
        }
        target = best;
        eng.targetId = target.id;
      }

      if (target.remaining[0] !== ch) {
        eng.errors += 1;
        target.errorFlash = 1;
        eng.shakeMag = Math.max(eng.shakeMag, 6);
        triggerRedFlash(110);
        return;
      }

      const diff = DIFFICULTIES[configRef.current.difficulty] || DIFFICULTIES.medium;
      const { textWidth } = getWordBox(target);
      const hitX = target.x - textWidth / 2 + 5;
      const hitY = target.y;

      eng.shipAngle = Math.atan2(hitY - eng.shipY, hitX - eng.width / 2);
      const isKill = target.remaining.length === 1;

      target.remaining = target.remaining.slice(1);
      target.hitFlash = 1;
      target.y = Math.max(eng.hudHeight - 10, target.y - 3.5);

      eng.correctKeystrokes += 1;
      eng.baseScore += diff.pointsPerChar;

      const muzzleX = eng.width / 2 + Math.cos(eng.shipAngle) * 18;
      const muzzleY = eng.shipY + Math.sin(eng.shipAngle) * 18;
      eng.lasers.push({
        x1: muzzleX,
        y1: muzzleY,
        x2: hitX,
        y2: hitY,
        life: isKill ? 0.16 : 0.11,
        maxLife: isKill ? 0.16 : 0.11,
        isKill,
      });
      eng.muzzleFlash = 1;

      if (isKill) {
        const bonus = diff.wordBonus + target.original.length * 4;
        eng.baseScore += bonus;
        eng.wordsTyped += 1;

        spawnParticles(
          target.x,
          target.y,
          20,
          ['#00f5ff', '#f8fafc', '#cbd5e1'],
          [65, 220],
          [1.6, 3.6],
          [0.25, 0.6]
        );
        eng.shockwaves.push({
          x: target.x,
          y: target.y,
          radius: 10,
          maxRadius: 50 + target.original.length * 3,
          life: 0.32,
          maxLife: 0.32,
        });
        eng.popups.push({
          x: target.x,
          y: target.y - 8,
          text: `+${bonus}`,
          color: '#00f5ff',
          life: 0.72,
          maxLife: 0.72,
          large: false,
        });

        eng.words = eng.words.filter((w) => w.id !== target.id);
        eng.targetId = null;
        eng.shakeMag = Math.max(eng.shakeMag, 2.8);

        if (eng.words.length === 0) {
          eng.spawnTimer = Math.min(eng.spawnTimer, 0.25);
        }
      } else {
        spawnParticles(hitX, hitY, 5, ['#00f5ff', '#f8fafc'], [35, 110], [1.2, 2.4], [0.14, 0.28]);
      }

      pushHud();
    };

    const drawShip = () => {
      const x = eng.width / 2;
      const y = eng.shipY;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(eng.shipAngle + Math.PI / 2);

      const glow = ctx.createRadialGradient(0, 14, 1, 0, 18, 16);
      glow.addColorStop(0, 'rgba(0, 245, 255, 0.5)');
      glow.addColorStop(1, 'rgba(0, 245, 255, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 16, 16, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#0b0f19';
      ctx.strokeStyle = '#00f5ff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.lineTo(13, 12);
      ctx.lineTo(0, 6);
      ctx.lineTo(-13, 12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(0, -3, 2.3 + eng.muzzleFlash * 2, 0, Math.PI * 2);
      ctx.fill();

      if (eng.muzzleFlash > 0.05) {
        ctx.globalAlpha = eng.muzzleFlash;
        ctx.fillStyle = '#00f5ff';
        ctx.beginPath();
        ctx.arc(0, -19, 4 + eng.muzzleFlash * 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const drawWord = (w, isLocked) => {
      const { fontSize, textWidth, boxW, boxH } = getWordBox(w);
      const left = w.x - boxW / 2;
      const top = w.y - boxH / 2;
      const dangerRatio = Math.max(
        0,
        Math.min(1, (w.y - eng.hudHeight) / Math.max(1, eng.breachY - eng.hudHeight))
      );
      const nearDanger = dangerRatio > 0.76;

      ctx.save();
      ctx.globalAlpha = Math.max(0.15, w.spawnFade);

      if (isLocked) {
        ctx.save();
        ctx.strokeStyle = 'rgba(0, 245, 255, 0.16)';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.moveTo(eng.width / 2, eng.shipY);
        ctx.lineTo(w.x, w.y);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      drawRoundedRect(ctx, left, top, boxW, boxH, 8);
      if (w.errorFlash > 0.1) {
        ctx.fillStyle = 'rgba(62, 12, 24, 0.9)';
      } else if (isLocked) {
        ctx.fillStyle = 'rgba(0, 32, 42, 0.92)';
      } else {
        ctx.fillStyle = 'rgba(11, 15, 25, 0.85)';
      }
      ctx.fill();

      if (w.errorFlash > 0.1) {
        ctx.strokeStyle = '#ff3b5c';
        ctx.lineWidth = 1.8;
      } else if (isLocked) {
        ctx.shadowColor = 'rgba(0, 245, 255, 0.45)';
        ctx.shadowBlur = 14;
        ctx.strokeStyle = '#00f5ff';
        ctx.lineWidth = 1.6;
      } else if (nearDanger) {
        ctx.strokeStyle = 'rgba(255, 59, 92, 0.72)';
        ctx.lineWidth = 1.3;
      } else {
        ctx.strokeStyle = 'rgba(203, 213, 225, 0.24)';
        ctx.lineWidth = 1;
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      if (isLocked) {
        const tick = 5;
        const pad = 4;
        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(left - pad, top - pad + tick);
        ctx.lineTo(left - pad, top - pad);
        ctx.lineTo(left - pad + tick, top - pad);
        ctx.moveTo(left + boxW + pad - tick, top - pad);
        ctx.lineTo(left + boxW + pad, top - pad);
        ctx.lineTo(left + boxW + pad, top - pad + tick);
        ctx.moveTo(left - pad, top + boxH + pad - tick);
        ctx.lineTo(left - pad, top + boxH + pad);
        ctx.lineTo(left - pad + tick, top + boxH + pad);
        ctx.moveTo(left + boxW + pad - tick, top + boxH + pad);
        ctx.lineTo(left + boxW + pad, top + boxH + pad);
        ctx.lineTo(left + boxW + pad, top + boxH + pad - tick);
        ctx.stroke();
      }

      ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';

      const textX = w.x - textWidth / 2;
      const textY = w.y + 0.5;
      const firstChar = w.remaining[0] || '';
      const rest = w.remaining.slice(1);
      const firstW = ctx.measureText(firstChar).width;

      ctx.fillStyle = isLocked ? (w.hitFlash > 0.4 ? '#f8fafc' : '#00f5ff') : nearDanger ? '#f8fafc' : '#00f5ff';
      ctx.fillText(firstChar, textX, textY);
      ctx.fillStyle = nearDanger ? '#cbd5e1' : '#f8fafc';
      ctx.fillText(rest, textX + firstW, textY);

      ctx.restore();
    };

    const update = (dt) => {
      const diff = DIFFICULTIES[configRef.current.difficulty] || DIFFICULTIES.medium;
      const starMult = phaseRef.current === 'playing' ? diff.starBoost : 0.6;
      for (const s of eng.stars) {
        s.y += s.speed * starMult * dt;
        s.twinklePhase += s.twinkleSpeed * dt;
        if (s.y > eng.height + 4) {
          s.y = -4;
          s.x = Math.random() * eng.width;
        }
      }

      if (eng.shakeMag > 0) eng.shakeMag = Math.max(0, eng.shakeMag - dt * 36);
      if (eng.muzzleFlash > 0) eng.muzzleFlash = Math.max(0, eng.muzzleFlash - dt * 11);

      for (let i = eng.lasers.length - 1; i >= 0; i -= 1) {
        eng.lasers[i].life -= dt;
        if (eng.lasers[i].life <= 0) eng.lasers.splice(i, 1);
      }
      for (let i = eng.particles.length - 1; i >= 0; i -= 1) {
        const p = eng.particles[i];
        p.life -= dt;
        if (p.life <= 0) {
          eng.particles.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= 0.96;
        p.vy *= 0.96;
      }
      for (let i = eng.shockwaves.length - 1; i >= 0; i -= 1) {
        const sw = eng.shockwaves[i];
        sw.life -= dt;
        if (sw.life <= 0) {
          eng.shockwaves.splice(i, 1);
          continue;
        }
        const t = 1 - sw.life / sw.maxLife;
        sw.radius = 10 + (sw.maxRadius - 10) * (1 - (1 - t) ** 3);
      }
      for (let i = eng.popups.length - 1; i >= 0; i -= 1) {
        const pop = eng.popups[i];
        pop.life -= dt;
        if (pop.life <= 0) {
          eng.popups.splice(i, 1);
          continue;
        }
        pop.y -= 38 * dt;
      }

      if (phaseRef.current !== 'playing') return;

      eng.elapsed += dt;
      eng.timeRemaining = Math.max(0, eng.timeRemaining - dt);

      if (eng.timeRemaining <= 0) {
        finishGame();
        return;
      }

      const ceilSec = Math.ceil(eng.timeRemaining);
      if (ceilSec !== eng.lastShownSecond) {
        eng.lastShownSecond = ceilSec;
        pushHud();
      }

      const progress = Math.min(1, eng.elapsed / Math.max(1, configRef.current.duration));
      const interval = diff.startSpawnInterval - progress * (diff.startSpawnInterval - diff.minSpawnInterval);
      eng.spawnTimer -= dt;
      if (eng.spawnTimer <= 0 && eng.words.length < diff.maxActive) {
        spawnWord();
        eng.spawnTimer = interval * (0.86 + Math.random() * 0.28);
      }

      let missedAny = false;
      for (let i = eng.words.length - 1; i >= 0; i -= 1) {
        const w = eng.words[i];
        w.y += w.speed * dt;
        w.spawnFade = Math.min(1, w.spawnFade + dt * 4);
        if (w.hitFlash > 0) w.hitFlash = Math.max(0, w.hitFlash - dt * 6);
        if (w.errorFlash > 0) w.errorFlash = Math.max(0, w.errorFlash - dt * 5);

        // Missed word penalty (-5 points). Never ends the game early.
        if (w.y >= eng.breachY) {
          if (eng.targetId === w.id) eng.targetId = null;
          eng.words.splice(i, 1);
          eng.missedWords += 1;
          missedAny = true;

          spawnParticles(w.x, eng.breachY, 14, ['#ff3b5c', '#f8fafc'], [50, 170], [1.5, 3.4], [0.24, 0.5]);
          eng.popups.push({
            x: Math.min(Math.max(w.x, 38), eng.width - 38),
            y: eng.breachY - 14,
            text: '-5',
            color: '#ff3b5c',
            life: 0.95,
            maxLife: 0.95,
            large: true,
          });
          eng.shakeMag = Math.max(eng.shakeMag, 4.5);
          triggerRedFlash(145);

          if (eng.words.length === 0) {
            eng.spawnTimer = Math.min(eng.spawnTimer, 0.35);
          }
        }
      }

      if (missedAny) pushHud();

      const target = getLockedWord();
      const desired = target
        ? Math.atan2(target.y - eng.shipY, target.x - eng.width / 2)
        : -Math.PI / 2;
      eng.shipAngle = lerpAngle(eng.shipAngle, desired, Math.min(1, dt * 16));
    };

    const render = () => {
      ctx.save();
      ctx.fillStyle = '#0b0f19';
      ctx.fillRect(0, 0, eng.width, eng.height);

      if (eng.shakeMag > 0.1) {
        const sx = (Math.random() - 0.5) * eng.shakeMag * 2;
        const sy = (Math.random() - 0.5) * eng.shakeMag * 2;
        ctx.translate(sx, sy);
      }

      for (const s of eng.stars) {
        const twinkle = 0.78 + Math.sin(s.twinklePhase) * 0.22;
        ctx.globalAlpha = s.alpha * twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (phaseRef.current !== 'setup') {
        const lineGrad = ctx.createLinearGradient(0, eng.breachY, eng.width, eng.breachY);
        lineGrad.addColorStop(0, 'rgba(0, 245, 255, 0)');
        lineGrad.addColorStop(0.25, 'rgba(0, 245, 255, 0.26)');
        lineGrad.addColorStop(0.5, 'rgba(0, 245, 255, 0.45)');
        lineGrad.addColorStop(0.75, 'rgba(0, 245, 255, 0.26)');
        lineGrad.addColorStop(1, 'rgba(0, 245, 255, 0)');
        ctx.strokeStyle = lineGrad;
        ctx.lineWidth = 1;
        ctx.setLineDash([6, 8]);
        ctx.beginPath();
        ctx.moveTo(0, eng.breachY);
        ctx.lineTo(eng.width, eng.breachY);
        ctx.stroke();
        ctx.setLineDash([]);

        for (const l of eng.lasers) {
          const alpha = Math.max(0, l.life / l.maxLife);
          ctx.save();
          ctx.lineCap = 'round';
          ctx.strokeStyle = `rgba(0, 245, 255, ${alpha * 0.72})`;
          ctx.lineWidth = (l.isKill ? 7.5 : 5) * alpha;
          ctx.beginPath();
          ctx.moveTo(l.x1, l.y1);
          ctx.lineTo(l.x2, l.y2);
          ctx.stroke();

          ctx.strokeStyle = `rgba(248, 250, 252, ${alpha})`;
          ctx.lineWidth = (l.isKill ? 2.2 : 1.5) * alpha;
          ctx.beginPath();
          ctx.moveTo(l.x1, l.y1);
          ctx.lineTo(l.x2, l.y2);
          ctx.stroke();
          ctx.restore();
        }

        for (const sw of eng.shockwaves) {
          const alpha = Math.max(0, sw.life / sw.maxLife);
          ctx.save();
          ctx.strokeStyle = '#00f5ff';
          ctx.globalAlpha = alpha * 0.7;
          ctx.lineWidth = 2 * alpha + 0.5;
          ctx.beginPath();
          ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        drawShip();

        const locked = getLockedWord();
        for (const w of eng.words) {
          if (locked && w.id === locked.id) continue;
          drawWord(w, false);
        }
        if (locked) drawWord(locked, true);
      }

      for (const p of eng.particles) {
        const alpha = Math.max(0, p.life / p.maxLife);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.4 + 0.6 * alpha), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      for (const pop of eng.popups) {
        const alpha = Math.max(0, pop.life / pop.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = pop.large ? '700 17px "JetBrains Mono", monospace' : '700 13px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = pop.color;
        ctx.fillText(pop.text, pop.x, pop.y);
        ctx.restore();
      }

      ctx.restore();
    };

    const onKeyDown = (e) => {
      if (phaseRef.current !== 'playing') return;
      if (e.key === 'Tab') {
        e.preventDefault();
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      if (document.activeElement === mobileInputRef.current) return;
      if (e.key.length === 1 && /^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        handleTypedChar(e.key);
      }
    };

    const onMobileInput = () => {
      const input = mobileInputRef.current;
      if (!input || !input.value) return;
      for (const ch of input.value) handleTypedChar(ch);
      input.value = '';
    };

    // Expose spawn starter cleanly via ref
    eng.seedOpeningWords = () => {
      spawnWord();
      spawnWord();
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('keydown', onKeyDown);
    const mobileEl = mobileInputRef.current;
    mobileEl?.addEventListener('input', onMobileInput);

    let rafId = 0;
    const tick = (timestamp) => {
      if (!eng.lastFrameTime) eng.lastFrameTime = timestamp;
      const dt = Math.min(0.05, Math.max(0, (timestamp - eng.lastFrameTime) / 1000));
      eng.lastFrameTime = timestamp;
      update(dt);
      render();
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('keydown', onKeyDown);
      mobileEl?.removeEventListener('input', onMobileInput);
    };
  }, []);

  const beginRound = (nameToUse) => {
    const eng = engineRef.current;
    configRef.current = {
      playerName: nameToUse,
      duration,
      difficulty,
    };

    eng.timeRemaining = duration;
    eng.elapsed = 0;
    eng.lastShownSecond = duration;
    eng.spawnTimer = 1.35;
    eng.baseScore = 0;
    eng.wordsTyped = 0;
    eng.missedWords = 0;
    eng.correctKeystrokes = 0;
    eng.errors = 0;
    eng.targetId = null;
    eng.words = [];
    eng.recentWords = [];
    eng.lasers = [];
    eng.particles = [];
    eng.shockwaves = [];
    eng.popups = [];
    eng.shipAngle = -Math.PI / 2;
    eng.muzzleFlash = 0;
    eng.shakeMag = 0;
    eng.lastFrameTime = performance.now();

    phaseRef.current = 'playing';
    setResult(null);
    setErrorFlash(false);
    setHud({
      timeRemaining: duration,
      score: 0,
      wordsTyped: 0,
      missedWords: 0,
    });
    setPhase('playing');

    eng.seedOpeningWords?.();

    if (isTouch) {
      mobileInputRef.current?.focus();
    } else if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  const handleStartSubmit = (e) => {
    e.preventDefault();
    const cleaned = playerName.trim();
    if (!cleaned) {
      setNameError(true);
      nameInputRef.current?.focus();
      return;
    }
    setNameError(false);
    beginRound(cleaned);
  };

  const handlePlayAgain = () => {
    beginRound(configRef.current.playerName || playerName.trim());
  };

  const handleBackToSetup = () => {
    const eng = engineRef.current;
    eng.words = [];
    eng.lasers = [];
    eng.particles = [];
    eng.shockwaves = [];
    eng.popups = [];
    eng.targetId = null;
    phaseRef.current = 'setup';
    setPhase('setup');
    setErrorFlash(false);
  };

  return (
    <div className="app-shell">
      <canvas ref={canvasRef} className="game-canvas" aria-label="Sudarshan Typeathon game canvas" />
      <div className={`error-flash${errorFlash ? ' is-active' : ''}`} aria-hidden="true" />

      <input
        ref={mobileInputRef}
        className="mobile-input"
        type="text"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="none"
        spellCheck={false}
        aria-label="Typing input"
      />

      {phase !== 'setup' && (
        <header className="hud-bar" role="banner">
          <div className="hud-player-wrap">
            <img src="./logo.png" alt="Sudarshan Typeathon logo" className="hud-logo" />
            <span className="hud-player-label">PLAYER</span>
            <span id="hud-player" className="hud-player-name">{configRef.current.playerName}</span>
          </div>

          <div
            id="hud-timer"
            className={`hud-timer${phase === 'playing' && hud.timeRemaining <= 10 && hud.timeRemaining > 0 ? ' is-warning' : ''}`}
            aria-live="polite"
          >
            {formatTime(hud.timeRemaining)}
          </div>

          <div className="hud-stats">
            <div className="hud-stat">
              <span className="hud-label">SCORE</span>
              <span id="hud-score" className={`hud-value${hud.score < 0 ? ' is-red' : ' is-cyan'}`}>
                {formatNumber(hud.score)}
              </span>
            </div>
            <div className="hud-stat">
              <span className="hud-label">WORDS TYPED</span>
              <span id="hud-typed" className="hud-value">{hud.wordsTyped}</span>
            </div>
            <div className="hud-stat">
              <span className="hud-label hud-label-red">MISSED</span>
              <span id="hud-missed" className="hud-value is-red">{hud.missedWords}</span>
            </div>
          </div>
        </header>
      )}

      {phase === 'playing' && isTouch && (
        <button
          type="button"
          className="touch-btn"
          onClick={() => mobileInputRef.current?.focus()}
        >
          Tap to Type
        </button>
      )}

      {phase === 'setup' && (
        <main className="overlay-screen" role="main">
          <section className="panel setup-panel" aria-labelledby="app-title">
            <div className="brand-header">
              <img src="./logo.png" alt="Sudarshan Typeathon logo" className="brand-logo" />
              <h1 id="app-title" className="brand-title">Sudarshan Typeathon</h1>
            </div>

            <form className="setup-form" onSubmit={handleStartSubmit} noValidate>
              <div className="field-group">
                <label htmlFor="player-name" className="field-label">PLAYER NAME / USERNAME</label>
                <input
                  ref={nameInputRef}
                  id="player-name"
                  type="text"
                  className={`text-input${nameError ? ' is-invalid' : ''}`}
                  maxLength={32}
                  placeholder="Enter your name or username"
                  autoComplete="off"
                  spellCheck={false}
                  value={playerName}
                  onChange={(e) => {
                    setPlayerName(e.target.value);
                    if (nameError && e.target.value.trim()) setNameError(false);
                  }}
                />
                {nameError && (
                  <p id="name-error" className="field-error" role="alert">
                    Please enter your name or username to start.
                  </p>
                )}
              </div>

              <div className="field-group">
                <span className="field-label">TIMER</span>
                <div className="option-grid" role="radiogroup" aria-label="Timer duration">
                  {TIMER_OPTIONS.map((opt) => (
                    <button
                      key={opt.seconds}
                      type="button"
                      role="radio"
                      aria-checked={duration === opt.seconds}
                      data-timer={opt.seconds}
                      className={`option-btn${duration === opt.seconds ? ' is-active' : ''}`}
                      onClick={() => setDuration(opt.seconds)}
                    >
                      <span className="option-title">{opt.label}</span>
                      <span className="option-sub">{opt.detail}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="field-group">
                <span className="field-label">DIFFICULTY</span>
                <div className="option-grid" role="radiogroup" aria-label="Difficulty level">
                  {Object.values(DIFFICULTIES).map((diff) => (
                    <button
                      key={diff.id}
                      type="button"
                      role="radio"
                      aria-checked={difficulty === diff.id}
                      data-difficulty={diff.id}
                      className={`option-btn${difficulty === diff.id ? ' is-active' : ''}`}
                      onClick={() => setDifficulty(diff.id)}
                    >
                      <span className="option-title">{diff.label}</span>
                      <span className="option-sub">{diff.meta}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button id="start-btn" type="submit" className="primary-btn">
                START GAME
              </button>
            </form>

            <footer className="creator-credit">
              Developed and created by <span className="creator-name">The Gohel</span>
            </footer>
          </section>
        </main>
      )}

      {phase === 'finished' && result && (
        <div className="overlay-screen" role="dialog" aria-modal="true" aria-labelledby="result-player">
          <section className="panel result-panel">
            <div className="result-header">
              <img src="./logo.png" alt="Sudarshan Typeathon logo" className="result-logo" />
              <span className="result-brand">Sudarshan Typeathon</span>
              <h2 id="result-player" className="result-player">{result.playerName}</h2>
              <p className="result-meta">{result.difficultyLabel} · {result.durationLabel}</p>
            </div>

            <div className="net-score-card">
              <span className="net-score-label">FINAL NET SCORE</span>
              <span id="res-net-score" className={`net-score-value${result.netScore < 0 ? ' is-negative' : ''}`}>
                {formatNumber(result.netScore)}
              </span>
              <span className="net-score-formula">
                Base Score ({formatNumber(result.baseScore)}) − Penalty ({formatNumber(result.penaltyPoints)})
              </span>
            </div>

            <div className="breakdown-grid">
              <div className="metric-cell">
                <span className="metric-label">Base Score</span>
                <span id="res-base-score" className="metric-value is-cyan">{formatNumber(result.baseScore)}</span>
              </div>
              <div className="metric-cell">
                <span className="metric-label">Words Typed</span>
                <span id="res-words-typed" className="metric-value">{result.wordsTyped}</span>
              </div>
              <div className="metric-cell">
                <span className="metric-label">Missed Words</span>
                <span id="res-missed" className={`metric-value${result.missedWords > 0 ? ' is-red' : ''}`}>
                  {result.missedWords}
                </span>
              </div>
              <div className="metric-cell">
                <span className="metric-label">Penalty Points</span>
                <span id="res-penalty" className={`metric-value${result.penaltyPoints > 0 ? ' is-red' : ''}`}>
                  {result.penaltyPoints > 0 ? `-${formatNumber(result.penaltyPoints)}` : '0'}
                </span>
              </div>
              <div className="metric-cell">
                <span className="metric-label">WPM</span>
                <span id="res-wpm" className="metric-value is-cyan">{result.wpm}</span>
              </div>
              <div className="metric-cell">
                <span className="metric-label">Accuracy</span>
                <span id="res-accuracy" className="metric-value">{result.accuracy}%</span>
              </div>
            </div>

            <div className="result-actions">
              <button id="play-again-btn" type="button" className="primary-btn" onClick={handlePlayAgain}>
                Play Again
              </button>
              <button id="change-settings-btn" type="button" className="secondary-btn" onClick={handleBackToSetup}>
                Change Settings
              </button>
            </div>

            <footer className="creator-credit">
              Developed and created by <span className="creator-name">The Gohel</span>
            </footer>
          </section>
        </div>
      )}
    </div>
  );
}

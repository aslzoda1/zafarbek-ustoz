// Happy Birthday instrumental: Tone.js orqali jonli sintez (mp3 fayl kerak emas)
// O'z mp3 faylingizni qo'ymoqchi bo'lsangiz: new Audio('/happy-birthday.mp3') bilan almashtiring.
import * as Tone from "tone";

const B = 0.56; // bitta zarb (sekund)
const MELODY = [
  ["G4", 0.75], ["G4", 0.25], ["A4", 1], ["G4", 1], ["C5", 1], ["B4", 2],
  ["G4", 0.75], ["G4", 0.25], ["A4", 1], ["G4", 1], ["D5", 1], ["C5", 2],
  ["G4", 0.75], ["G4", 0.25], ["G5", 1], ["E5", 1], ["C5", 1], ["B4", 1], ["A4", 1],
  ["F5", 0.75], ["F5", 0.25], ["E5", 1], ["C5", 1], ["D5", 1], ["C5", 3],
];
// akkordlar: [boshlanish zarbi, notalar]
const CHORDS = [
  [1, ["C3", "E3", "G3"]], [4, ["G2", "B2", "D3", "F3"]], [7, ["G2", "B2", "D3", "F3"]], [10, ["C3", "E3", "G3"]],
  [13, ["C3", "E3", "A#3"]], [16, ["F2", "A2", "C3"]], [19, ["C3", "E3", "G3"]], [20, ["G2", "B2", "F3"]], [22, ["C3", "E3", "G3"]],
];
const LOOP_BEATS = 27;

let ready = false, part, chordPart, lead, pad, reverb, playing = false;

async function setup() {
  await Tone.start();
  if (ready) return;
  reverb = new Tone.Reverb({ decay: 3.2, wet: 0.35 }).toDestination();
  lead = new Tone.PolySynth(Tone.FMSynth, {
    harmonicity: 3.01, modulationIndex: 6,
    envelope: { attack: 0.005, decay: 0.6, sustain: 0.08, release: 1.4 },
    modulationEnvelope: { attack: 0.002, decay: 0.3, sustain: 0, release: 0.4 },
    volume: -9,
  }).connect(reverb);
  pad = new Tone.PolySynth(Tone.Synth, {
    oscillator: { type: "triangle" },
    envelope: { attack: 0.08, decay: 0.8, sustain: 0.4, release: 1.6 },
    volume: -22,
  }).connect(reverb);

  let t = 0;
  const events = MELODY.map(([n, d]) => { const e = { time: t * B, note: n, dur: d * B * 0.9 }; t += d; return e; });
  part = new Tone.Part((time, e) => lead.triggerAttackRelease(e.note, e.dur, time), events);
  part.loop = true; part.loopEnd = LOOP_BEATS * B;
  chordPart = new Tone.Part((time, e) => pad.triggerAttackRelease(e.notes, B * 2.6, time),
    CHORDS.map(([beat, notes]) => ({ time: beat * B, notes })));
  chordPart.loop = true; chordPart.loopEnd = LOOP_BEATS * B;
  part.start(0); chordPart.start(0);
  ready = true;
}

export async function playMusic() {
  await setup();
  if (playing) return;
  Tone.Destination.volume.cancelScheduledValues(Tone.now());
  Tone.Destination.volume.value = -40;
  Tone.Destination.volume.rampTo(0, 2.5); // fade-in
  Tone.getTransport().start("+0.05");
  playing = true;
}

export function pauseMusic() {
  if (!ready || !playing) return;
  Tone.Destination.volume.rampTo(-40, 0.6);
  setTimeout(() => Tone.getTransport().pause(), 620);
  playing = false;
}

export const isPlaying = () => playing;

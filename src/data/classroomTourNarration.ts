/**
 * Neural narration for the demo guest classroom tour (`ClassroomTour`).
 *
 * Each slide narration line has one pre-generated MP3 from the Pyxis media
 * worker's local neural voice engine (Kokoro-82M, Clear preset), stored under
 * `public/audio/classroom/tour`. `tests/classroom-audio.test.ts` fails when a
 * line in `guestSample.ts` changes and its audio drifts.
 */
import { classroomSessions } from "./guestSample";

/** Narrator used by the tour; matches VOICE_SETTINGS.clear. */
export const CLASSROOM_TOUR_NARRATOR = {
  id: "clear",
  label: "Clear",
  note: "US English · female · steady pace",
} as const;

export type ClassroomTourNarrationClip = {
  clipId: string;
  /** Path relative to the app base URL. */
  file: string;
  /** Exact text voiced in the MP3. */
  text: string;
  division: string;
  slideN: string;
  lineIndex: number;
};

export function classroomTourLineFile(
  division: string,
  slideN: string,
  lineIndex: number,
): string {
  return `audio/classroom/tour/${division.toLowerCase()}-${slideN}-${lineIndex + 1}.mp3`;
}

/** One clip per narration line of every sample classroom session. */
export const CLASSROOM_TOUR_NARRATION: readonly ClassroomTourNarrationClip[] =
  classroomSessions.flatMap((session) =>
    session.slides.flatMap((slide) =>
      slide.narration.map((line, lineIndex) => ({
        clipId: `tour-${session.division.toLowerCase()}-${slide.n}-${lineIndex + 1}`,
        file: classroomTourLineFile(session.division, slide.n, lineIndex),
        text: line,
        division: session.division,
        slideN: slide.n,
        lineIndex,
      })),
    ),
  );

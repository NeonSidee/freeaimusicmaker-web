// What a page for one kind of song is made of (see pages.ts). The maker on it is the same as on the main page.

export interface Example {
  readonly style: string;
  readonly lyrics: string;
}

/** A sound to tap: its text goes into the Sound box. */
export interface Look {
  readonly name: string;
  readonly text: string;
  readonly style: string;
}

/** One box of the little form that writes a first set of lyrics. */
export interface Blank {
  readonly id: string;
  readonly label: string;
  /** Shown in the empty box, and used when it is left empty. */
  readonly hint: string;
  readonly must?: true;
  /** Left empty, the lines with it are left out. */
  readonly optional?: true;
}

export interface Block {
  readonly title: string;
  readonly text: string;
}

export interface Question {
  readonly q: string;
  readonly a: string;
}

export interface Landing {
  readonly slug: string;
  /** The words of the link to it. */
  readonly link: string;
  readonly title: string;
  readonly description: string;
  readonly h1: string;
  readonly lede: string;
  readonly promises: readonly [string, string, string];
  /** What stands in the Sound box from the start. */
  readonly style?: string;
  readonly fill?: {
    readonly title: string;
    readonly button: string;
    readonly note?: string;
    readonly blanks: readonly Blank[];
    readonly sets: readonly Example[];
  };
  /** A box for what the song is about: its buttons open ChatGPT or Claude with everything asked for. */
  readonly ask?: {
    readonly title: string;
    readonly hint: string;
    readonly note: string;
    /** What the AI is asked; what the song is about goes after it. */
    readonly prompt: string;
    /** In its place when the box is empty. */
    readonly empty: string;
  };
  readonly looks?: { readonly title: string; readonly list: readonly Look[] };
  /** What "Try an example" puts in; without them the ones of the main page. */
  readonly examples?: readonly Example[];
  /** Mostly music without words: its sounds are examples too, with empty lyrics. */
  readonly wordless?: true;
  readonly table?: {
    readonly title: string;
    readonly head: readonly [string, string, string];
    readonly rows: readonly (readonly [string, string, string])[];
    /** May hold links. */
    readonly note: string;
  };
  /** How an address that opens the maker with a song filled in is made (src/link.ts reads it). */
  readonly address?: {
    readonly title: string;
    readonly text: string;
    readonly form: string;
    readonly parts: readonly (readonly [name: string, text: string])[];
    /** May hold links. */
    readonly note: string;
  };
  readonly how: { readonly title: string; readonly steps: readonly [Block, Block, Block] };
  readonly tips: { readonly title: string; readonly list: readonly Block[] };
  readonly faq: readonly Question[];
}

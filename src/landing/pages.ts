// The words of the pages for one kind of song. scripts/landing.mts turns each into a page of its own
// (/ai-rap-generator/, /suno-alternative/…) with the full maker on it. All lyrics are original.
import type { Landing } from "./types.ts";

const FREE: readonly [string, string, string] = ["No sign up", "No credits", "Unlimited songs"];

export const PAGES: readonly Landing[] = [
  {
    slug: "suno-alternative",
    link: "Suno alternative",
    title: "Free Suno Alternative – No Sign Up, Unlimited Downloads",
    description:
      "A free Suno alternative with no account, no credits and no download limit. Turn lyrics into full songs with vocals and keep every one as MP3 or WAV.",
    h1: "Free Suno Alternative",
    lede: "Full songs with vocals, free and with no account. Make as many as you like and keep every one, as MP3 or WAV.",
    promises: ["No sign up", "No credits", "Unlimited downloads"],
    table: {
      title: "Suno's free plan next to ours",
      head: ["", "Suno Free", "Free AI Music Maker"],
      rows: [
        ["Account", "Needed", "Not needed"],
        ["Songs", "50 credits a day, enough for 10 songs", "No limit"],
        ["Downloads", "None each month. Some accounts get up to 7 trial ones in total", "No limit, MP3 and WAV"],
        ["Longest song", "8 minutes", "3 minutes"],
        ["Where songs are made", "On Suno's servers, so any device works", "On your own computer, in Chrome or Edge"],
        ["Your lyrics", "Sent to Suno", "Never leave your browser"],
        ["Best sound", "On paid plans", "The same for everyone"],
      ],
      note: `Suno's numbers are from its <a href="https://suno.com/pricing" target="_blank" rel="noopener">pricing page</a> and its <a href="https://help.suno.com/en/articles/13876865" target="_blank" rel="noopener">help pages</a>, checked on 24 December 2026.`,
    },
    how: {
      title: "Switching from Suno",
      steps: [
        { title: "Bring your lyrics", text: "Paste them as they are. Tags like [Verse], [Chorus] and [Bridge] work here too." },
        { title: "Describe the sound", text: "Genre, voice, instruments and mood, the way you'd write a style line on Suno. Leave out artist names." },
        { title: "Make it and keep it", text: "The first time there's a one-time download of about 2 to 4 GB. After that songs start straight away, and you can download every one." },
      ],
    },
    tips: {
      title: "Which one should you pick?",
      list: [
        { title: "Ours, to keep your songs", text: "You can download every song you make, the first and the five hundredth. Nothing counts down." },
        { title: "Ours, for many tries", text: "Change a word, try another style, make three versions. Tries cost nothing, so you can keep going until it's right." },
        { title: "Suno, on a phone or an old laptop", text: "Our songs are made on your own device, so a computer with a good graphics card is best. Suno does the work on its servers." },
        { title: "Suno, for long songs and remixes", text: "We stop at 3 minutes. Suno goes to 8, makes covers and helps you write the lyrics." },
      ],
    },
    faq: [
      { q: "Is there a completely free Suno alternative?", a: "Yes. Here you can make and download as many songs as you like without paying or signing up." },
      {
        q: "Can I still download songs on Suno's free plan?",
        a: "Not every month. Since 3 September 2026 Suno's free plan has no monthly downloads. Accounts opened before that date get up to 7 trial downloads in total, for personal use.",
      },
      {
        q: "Does it sound as good as Suno?",
        a: "Suno's paid models are still more polished. Ours is good for demos, gifts, videos and fun, and because every try is free you can make ten versions and keep the best one.",
      },
      { q: "Do my Suno prompts work here?", a: "Mostly. Section tags and style descriptions work the same way. Suno's own features, like Personas and Voices, don't." },
      { q: "How can it be free with no limits?", a: "Songs are made on your own computer instead of on our servers. A song costs us nothing, so there is nothing to charge you for." },
      {
        q: "What do I need to run it?",
        a: "A computer with Chrome or Edge and about 6 GB of free space for the one-time download. A gaming PC or a recent Mac is fastest. Newer phones work too, but a song takes a few minutes there.",
      },
      { q: "Is this site connected to Suno?", a: "No. Suno is a trademark of Suno, Inc. The music AI here is by ACE Music." },
    ],
  },

  {
    slug: "udio-alternative",
    link: "Udio alternative",
    title: "Free Udio Alternative – Download Every Song, No Sign Up",
    description:
      "Udio switched off downloads in October 2025. This free Udio alternative lets you download every song as MP3 or WAV, with no account, no credits and no limit.",
    h1: "Free Udio Alternative",
    lede: "Udio switched off downloads in October 2025. Here every song you make is yours to download, free and with no account.",
    promises: ["No sign up", "No credits", "Unlimited downloads"],
    table: {
      title: "Udio's free plan next to ours",
      head: ["", "Udio Free", "Free AI Music Maker"],
      rows: [
        ["Account", "Needed", "Not needed"],
        ["Songs", "10 credits a day, up to 100 a month", "No limit"],
        ["Full songs", "3 a day, 2:10 each", "No limit, up to 3 minutes each"],
        ["Downloads", "Switched off", "No limit, MP3 and WAV"],
        ["Where songs are made", "On Udio's servers, so any device works", "On your own computer, in Chrome or Edge"],
      ],
      note: `Udio's numbers are from its <a href="https://www.udio.com/pricing" target="_blank" rel="noopener">pricing page</a>. The part about downloads is from its <a href="https://help.udio.com/en/articles/12683565-changes-associated-with-the-universal-music-group-umg-partnership" target="_blank" rel="noopener">help page</a>, dated 17 February 2026. Both checked on 24 December 2026.`,
    },
    how: {
      title: "Switching from Udio",
      steps: [
        { title: "Describe the sound", text: "Udio prompts are mostly tags: genre, mood, instruments, voice. Put the same words in the Sound box, without artist names." },
        { title: "Add your lyrics", text: "Paste them and mark the parts with Verse and Chorus. Leave the box empty for an instrumental." },
        { title: "Make it and download it", text: "The first time there's a one-time download of about 2 to 4 GB. After that songs start straight away, and every one can be saved." },
      ],
    },
    tips: {
      title: "What's different here",
      list: [
        { title: "A whole song in one go", text: "No extending in short pieces. Pick a length up to 3 minutes and you get the full song at once." },
        { title: "Files, not links", text: "MP3 for sending, WAV for editing. They're on your computer, so nobody can switch them off later." },
        { title: "Your computer does the work", text: "That's why there are no credits. It also means a computer with a good graphics card is best." },
        { title: "What we don't have", text: "No editing inside a song, no stems and no remixing of your own audio. Udio is stronger there." },
      ],
    },
    faq: [
      {
        q: "Can you still download songs from Udio?",
        a: "Udio's help page says that downloading of audio, video and stems has been disabled. That happened on 29 October 2025, together with its deal with Universal Music Group. You can still make and play songs there.",
      },
      { q: "Is this Udio alternative free?", a: "Yes. No account, no credits, and no limit on songs or downloads." },
      { q: "Can I get my old Udio songs into this?", a: "No. This makes new songs from your words. You can paste the same lyrics and describe the same sound, but it will be a new recording." },
      {
        q: "Does it sound as good as Udio?",
        a: "Udio is very good at detailed, polished sound. Ours is good for demos, gifts, videos and fun, and because every try is free you can make ten versions and keep the best one.",
      },
      { q: "Can I use the songs in my videos?", a: "Yes, in your videos, streams and projects. Use lyrics you have the right to use, and check the platform's rules on AI-made music." },
      { q: "Is this site connected to Udio?", a: "No. Udio is a product of Uncharted Labs, Inc. The music AI here is by ACE Music." },
    ],
  },

  {
    slug: "make-a-song-with-chatgpt",
    link: "Song with ChatGPT",
    title: "Make a Song With ChatGPT – Free, With Vocals, No Sign Up",
    description:
      "Tell ChatGPT or Claude what your song is about. It writes the lyrics and gives you a link that opens them here, ready to be sung. Free, with no account.",
    h1: "Make a Song With ChatGPT or Claude",
    lede: "They write the words, and here the words get sung. Free, with no account, as many songs as you like.",
    promises: FREE,
    ask: {
      title: "What's your song about?",
      hint: "My dog who steals socks, funny pop song",
      note: "It opens in a new tab with everything asked for. Press send if it's waiting, then “Open my song” below the lyrics, and you're back here with everything filled in.",
      prompt: `Write a song for me, then give me a link that opens it in Free AI Music Maker, where it gets sung.

1. Write the lyrics, in the language I use below unless I ask for another. Put [Verse], [Chorus] or [Bridge] on a line of its own above each part, and keep the lines short enough to sing in one breath. About 10 lines make one minute, 20 lines two minutes (rap is quicker: 16 lines a minute). Stay under 28 lines.
2. Describe the sound in one line of English: genre, kind of voice, two or three instruments, mood. No names of artists or bands.
3. Show me the lyrics. Below them put a link with the text "Open my song" and this address, with your own words in place of the capitals:
https://freeaimusicmaker.com/#title=TITLE&sound=SOUND&lyrics=LYRICS
Inside the address write a space as %20, a new line as %0A, [ as %5B, ] as %5D, ( as %28, ) as %29, & as %26, ? as %3F and # as %23.

What the song is about: `,
      empty: "(ask me first)",
    },
    table: {
      title: "Can ChatGPT make a song by itself?",
      head: ["", "ChatGPT", "Free AI Music Maker"],
      rows: [
        ["Writes lyrics", "Yes, also for free", "No, you bring the words"],
        ["Instrumental music", "On paid plans, on the web and on desktop", "Yes, free"],
        ["Singing", "Not supported", "Yes, in over 30 languages"],
        ["Whole songs", "Not supported", "Up to 3 minutes, as MP3 or WAV"],
      ],
      note: `What ChatGPT can do is from OpenAI's <a href="https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex" target="_blank" rel="noopener">help page</a>, checked on 24 December 2026.`,
    },
    how: {
      title: "How to make a song with ChatGPT",
      steps: [
        { title: "Say what it's about", text: "A person, a joke, a birthday, a heartbreak. Add the kind of music if you already know it. Then pick ChatGPT or Claude." },
        { title: "Open the link it gives you", text: "First read the lyrics. If a line isn't right, ask for a change there and for a new link." },
        { title: "Press Make my song", text: "Everything is filled in already. The first song needs a one-time download of about 2 to 4 GB, and after that they start straight away." },
      ],
    },
    tips: {
      title: "Lyrics that sing well",
      list: [
        { title: "Give it something true", text: "“My dad burns every pancake” makes a better song than “a song about my dad”. Names, places and small habits work best." },
        { title: "Ask for short lines", text: "If you can't say a line in one breath, nobody can sing it in one. “Make the lines shorter” is all you have to write." },
        { title: "Let the chorus come back", text: "The same four lines after every verse. That's the part people remember." },
        { title: "Say how it should sound", text: "Genre first, then the voice, then two or three instruments: “slow ballad, deep male voice, piano and strings”." },
      ],
    },
    address: {
      title: "How the link works",
      text: "For AI assistants, and for anyone who likes to build the link by hand. This address opens the maker with a song filled in:",
      form: "https://freeaimusicmaker.com/#title=TITLE&sound=SOUND&lyrics=LYRICS",
      parts: [
        ["sound", "One line in English: genre, kind of voice, two or three instruments, mood."],
        ["lyrics", "One line per line, any language. [Verse], [Chorus] and [Bridge] stand on lines of their own. Without lyrics you get an instrumental."],
        ["title", "The song's name. Can be left out."],
        ["length", "30, 60, 120 or 180 seconds. Left out, the page picks the shortest length the words fit in."],
        ["versions", "1, 2 or 3 different versions of the song. Left out, it's one."],
      ],
      note: `Write a space as %20, a new line as %0A, and [ ] ( ) & ? # as %5B %5D %28 %29 %26 %3F %23. Nothing starts by itself: a person looks the song over and presses Make my song. What stands after the # never leaves their browser. <a href="#title=Sock%20Bandit&sound=Funny%20upbeat%20pop%2C%20cheeky%20female%20vocals%2C%20ukulele%2C%20hand%20claps&lyrics=%5BVerse%5D%0AOne%20on%20the%20sofa%2C%20one%20in%20the%20hall%0ATwo%20in%20the%20garden%2C%20I%20can%27t%20find%20them%20all%0A%0A%5BChorus%5D%0ASock%20bandit%2C%20give%20them%20back%0AFour%20little%20paws%20and%20a%20sneak%20attack">Try an example link</a>. The same in plain text: <a href="/llms.txt">llms.txt</a>. As a skill for assistants that use them: <a href="/.well-known/agent-skills/free-ai-music-maker/SKILL.md">SKILL.md</a>.`,
    },
    faq: [
      {
        q: "Can ChatGPT make songs?",
        a: "It writes lyrics. Since 23 December 2026 paid plans can also make sound effects and instrumental music, but OpenAI says that singing and finished songs aren't supported. That's the part this page does, for free.",
      },
      {
        q: "How do I turn ChatGPT lyrics into a song?",
        a: "Use the buttons at the top of this page, and the lyrics arrive here filled in. Or paste lyrics you already have into the box, write a line about the sound and press Make my song. You can download it as MP3 or WAV.",
      },
      { q: "Does it work with the free ChatGPT?", a: "Yes, even without an account there. It writes the lyrics and the link just the same." },
      { q: "Can Claude make music?", a: "Claude writes the lyrics and describes the sound. With the button above it also gives you the link, and the song is made and sung here." },
      {
        q: "Can the AI do all of it by itself?",
        a: "Yes, if it can work in your own browser, like Claude in Chrome. Ask it to open freeaimusicmaker.com, make a song about your topic and download it. The song is still made on your computer, so the browser has to run there.",
      },
      { q: "Does it work with Gemini and other AIs?", a: "It should work with any AI that can write a link. Press “Copy the prompt” and paste it there." },
      {
        q: "The link opened without my lyrics. What now?",
        a: "Copy the lyrics from the chat and paste them into the box here, then write a line about the sound. You can also ask the AI for the link again.",
      },
      {
        q: "Who can see my lyrics?",
        a: "ChatGPT or Claude sees what you write to it. We don't: the words come along in a part of the link that stays in your browser, and the song is made on your own device.",
      },
      { q: "Is this site connected to OpenAI or Anthropic?", a: "No. ChatGPT is a trademark of OpenAI and Claude is a trademark of Anthropic. The music AI here is by ACE Music." },
    ],
  },

  {
    slug: "lyrics-to-song",
    link: "Lyrics to song",
    title: "Lyrics to Song AI – Free, Unlimited, No Sign Up",
    description: "Paste your lyrics, pick a sound and hear them sung. Free lyrics to song AI with vocals in over 30 languages, unlimited songs, no sign up, MP3 and WAV download.",
    h1: "Free Lyrics to Song Generator",
    lede: "Paste your lyrics, pick a sound, and hear your own words sung. Free, as many songs as you like, and no account.",
    promises: FREE,
    how: {
      title: "How to turn lyrics into a song",
      steps: [
        { title: "Paste your words", text: "A finished lyric, a poem, a letter, a page from your notes. Mark the parts with Verse and Chorus if you like." },
        { title: "Say how it should sound", text: "Genre first, then the voice, then an instrument or two: “acoustic pop, soft female vocals, piano”." },
        { title: "Press Make my song", text: "Every version has a new melody. Make two or three, keep the best, and download it as MP3 or WAV." },
      ],
    },
    tips: {
      title: "Lyrics that sing well",
      list: [
        { title: "One breath per line", text: "If you can't say a line in one breath, the singer can't either. Cut long lines in two." },
        { title: "Mark the chorus", text: "Put [Chorus] on its own line above it, and paste it again after each verse. That's what makes it feel like a song." },
        { title: "Write names the way they sound", text: "If a name or a place comes out wrong, spell it by ear: “Shivawn” for Siobhan." },
        { title: "Give it room", text: "The page works out how long your words take to sing and switches off lengths that are too short." },
      ],
    },
    faq: [
      { q: "Is lyrics to song free here?", a: "Yes. No account, no credits and no limit on songs or downloads." },
      {
        q: "Can AI sing my lyrics?",
        a: "Yes. Paste them, pick a sound and press Make my song. You can have the same words sung as a ballad, a rap and a rock song, and keep the one you like.",
      },
      { q: "Can I turn a poem into a song?", a: "Yes. Paste it as it is. It helps to choose four lines that say what it's about and mark them as the chorus." },
      {
        q: "Does it change my words?",
        a: "No, it sings what you wrote. Now and then a line gets skipped or mumbled. Pick a longer length or make the song again and it usually comes back.",
      },
      { q: "Which languages can it sing?", a: "Over 30, including English, Spanish, Portuguese, French, German, Italian, Polish, Russian, Japanese, Korean and Chinese. It picks the language from your lyrics." },
      { q: "Do you keep my lyrics?", a: "No. The song is made on your own device and your lyrics never leave your browser." },
      { q: "Can I use lyrics from a famous song?", a: "Only if you have the right to. Lyrics belong to whoever wrote them, so use your own or ones you have permission for." },
    ],
  },

  {
    slug: "unlimited-ai-song-generator",
    link: "Unlimited song generator",
    title: "Unlimited AI Song Generator – Free, No Sign Up, No Credits",
    description: "Make as many songs as you like, with vocals and your own lyrics. Unlimited AI song generator: free, no sign up, no credits, no daily limit, MP3 and WAV download.",
    h1: "Unlimited AI Song Generator",
    lede: "Your own lyrics, sung as many times as you like. There are no credits and no daily limit, because your own computer makes the songs.",
    promises: ["No sign up", "No credits", "No daily limit"],
    table: {
      title: "Free plans elsewhere, and free here",
      head: ["", "Most free plans", "Here"],
      rows: [
        ["Songs", "From 1 try a month to about 10 songs a day", "No limit"],
        ["Account", "Usually needed", "Not needed, and no email"],
        ["Downloads", "Often counted or switched off", "No limit, MP3 and WAV"],
        ["Your own lyrics", "Usually yes", "Yes, in over 30 languages"],
        ["Longest song", "Between 2 and 8 minutes", "3 minutes"],
        ["Where songs are made", "On their servers, so any device works", "On your own computer, in Chrome or Edge"],
        ["Before the first song", "Nothing to download", "A one-time download of about 2 to 4 GB"],
      ],
      note: `The numbers of each site, with links to them, are in our <a href="/free-ai-music-generators/">comparison of free AI music generators</a>, checked on 24 December 2026.`,
    },
    how: {
      title: "How to make a song, and then another",
      steps: [
        { title: "Write or paste your words", text: "Your own lyrics, a poem, or lines from ChatGPT. Leave the box empty for an instrumental." },
        { title: "Say how it should sound", text: "Genre, voice, an instrument or two and the mood. Tap the buttons or type it." },
        { title: "Press Make my song", text: "Every version has a new melody. Nothing counts down, so press it again until you like what you hear." },
      ],
    },
    tips: {
      title: "What to do with no limit",
      list: [
        { title: "Make three at once", text: "Choose 3 songs under Versions and keep the best one." },
        { title: "Try ideas in 30 seconds", text: "Short songs are ready first. Make the full length once the idea works." },
        { title: "Change one thing at a time", text: "The same words with another voice, then the same voice in another genre. You'll hear what made the difference." },
        { title: "Download the ones you love", text: "The page keeps your last 30 songs. Save the good ones as MP3 or WAV and they're yours for good." },
      ],
    },
    faq: [
      {
        q: "Is there an AI song generator that is free and really unlimited, without signing up?",
        a: "Yes, this one. You can make and download as many songs as you like, with no account and no daily limit.",
      },
      {
        q: "How can it be unlimited?",
        a: "Most sites make songs on their own servers and pay for each one, so they stop you after a few. Here the music AI runs on your computer, inside the page. A song costs us nothing, so we have no reason to count them.",
      },
      {
        q: "What's the catch?",
        a: "Your computer does the work. You need Chrome or Edge, a decent graphics card and a one-time download of about 2 to 4 GB. Newer phones work too, but a song takes a few minutes there.",
      },
      { q: "Can it sing my own lyrics?", a: "Yes, in over 30 languages. Paste your words, mark the parts with Verse and Chorus, and choose a male or female voice, a duet or a choir." },
      { q: "Is there a watermark on the songs?", a: "No. You get the song as a clean MP3 or WAV file." },
      {
        q: "Can I sell the songs or use them on YouTube?",
        a: "Yes. We don't claim any rights in your songs. Use lyrics you have the right to use, and check the rules of the platform you publish on.",
      },
      { q: "How long does a song take?", a: "On a gaming PC or a recent Mac, a 30 second song takes a few seconds. On a phone it takes a few minutes." },
    ],
  },

  {
    slug: "local-ai-music-generator",
    link: "Local AI music generator",
    title: "Local AI Music Generator With Vocals – Free, No Install",
    description: "An AI music generator that runs on your own computer, with nothing to install. Songs with vocals from your lyrics, free and unlimited, and nothing is uploaded.",
    h1: "Local AI Music Generator",
    lede: "Songs with vocals, made on your own computer. There is nothing to install: the music AI runs inside this page, in Chrome or Edge.",
    promises: ["Runs on your computer", "Nothing uploaded", "No sign up"],
    table: {
      title: "A program you install, or this page",
      head: ["", "A program you install", "This page"],
      rows: [
        ["Setting it up", "Download the program, then the music AI, then connect the two", "Open the page and press Make my song"],
        ["One-time download", "Several GB", "About 2 to 4 GB"],
        ["Updates", "Up to you", "Done when you open the page"],
        ["What you can change", "Nearly everything", "Sound, lyrics, voice, length, tempo and key"],
        ["Longest song", "Often longer than ours", "3 minutes"],
        ["Your lyrics and songs", "Stay on your computer", "Stay in your browser, on your computer"],
      ],
      note: `If you want to change every setting, an installed program gives you more control. If you just want to hear your song, start here. <a href="/how-it-works/">How it works</a>`,
    },
    how: {
      title: "How to make AI music on your own computer",
      steps: [
        { title: "Open this page in Chrome or Edge", text: "Use a computer with a decent graphics card. The page looks at yours and tells you if something is missing." },
        { title: "Write words, pick a sound", text: "Leave the lyrics out for beats and background music." },
        { title: "Press Make my song", text: "The first time, the music AI is downloaded once, about 2 to 4 GB. After that songs start straight away." },
      ],
    },
    tips: {
      title: "Good to know",
      list: [
        { title: "Which computer", text: "A gaming PC or a Mac with an Apple chip is quick. Many newer laptops work too, only slower." },
        { title: "Free space", text: "The music AI takes about 4 to 6 GB. You can delete it any time under More options." },
        { title: "Where your songs are", text: "In this browser, on this computer. The page keeps the last 30, so download the ones you want to keep." },
        { title: "Close other heavy programs", text: "A game or a video editor needs the same graphics card. Songs are made faster when it's free." },
      ],
    },
    faq: [
      { q: "Is there a local AI music generator with vocals?", a: "Yes. This one sings your lyrics in over 30 languages, and makes instrumentals too, all on your own computer." },
      { q: "Do I need to install anything?", a: "No. It runs inside the page, in Chrome or Edge. The first time it downloads the music AI, about 2 to 4 GB, and your browser keeps it." },
      {
        q: "Does it work offline?",
        a: "You need the internet to open the page and for the one-time download. The song itself is made on your computer, and your lyrics and songs are not sent anywhere.",
      },
      { q: "Which music AI does it use?", a: "Two open music models: ACE Music v1 Flash and ACE-Step 1.5." },
      { q: "Is it like Suno, but local?", a: "You use it in a similar way: write lyrics, describe the sound, get a finished song. Suno's paid models sound more polished and make longer songs. Here you make as many as you like for free." },
      { q: "Is it really free?", a: "Yes. Make and download as many songs as you like. You don't need an account or credits." },
    ],
  },

  {
    slug: "ai-rap-generator",
    link: "Rap generator",
    title: "Free AI Rap Generator – Rap Songs With Vocals, No Sign Up",
    description: "Write your bars, pick a beat and hear them rapped. Free AI rap generator with beat and vocals: boom bap, trap, drill and more. Unlimited, no sign up.",
    h1: "Free AI Rap Generator",
    lede: "Write your bars, pick a beat, and hear them rapped over it. Free, as many tracks as you like, and no account.",
    promises: FREE,
    style: "Boom bap hip hop, confident male rap vocals, dusty drums, jazzy piano loop, vinyl crackle",
    looks: {
      title: "Pick a beat",
      list: [
        { name: "Boom bap", text: "Dusty drums and a piano loop. Good for wordy verses and stories.", style: "Boom bap hip hop, confident male rap vocals, dusty drums, jazzy piano loop, vinyl crackle" },
        { name: "Trap", text: "Deep 808s and fast hi-hats. Short lines hit harder here.", style: "Dark trap, confident male rap vocals, heavy 808 bass, rolling hi-hats, eerie bell melody" },
        { name: "Drill", text: "Sliding bass and off-beat drums, dark and tense.", style: "UK drill, fast male rap vocals, sliding 808 bass, sharp snares, dark piano" },
        { name: "Melodic rap", text: "Half sung, half rapped, with a hook people remember.", style: "Melodic rap, smooth emotional male vocals, soft synth pads, warm guitar loop, trap drums" },
        { name: "Old school", text: "A drum machine, scratches and a crowd shouting back.", style: "Old school 80s hip hop, energetic group rap vocals, funky drum machine, scratching, party feel" },
        { name: "Female rap", text: "Punchy drums, brass and a confident female voice.", style: "Hard-hitting hip hop, confident female rap vocals, punchy drums, brass stabs, deep bass" },
      ],
    },
    examples: [
      {
        style: "Boom bap hip hop, confident male rap vocals, dusty drums, jazzy piano loop, vinyl crackle",
        lyrics:
          "[Verse]\nNotebook open and the kettle on low\nWrote a whole verse before the sun could show\nNeighbours still asleep while I'm counting my bars\nRent's due Friday but I'm aiming for stars\nUsed to keep quiet at the back of the class\nNow every line I drop is polished like glass\n\n[Chorus]\nPen to the page, never running dry\nSay it out loud, let the words fly\nPen to the page, every single night\nKeep on writing till I get it right",
      },
      {
        style: "Dark trap, confident male rap vocals, heavy 808 bass, rolling hi-hats, eerie bell melody",
        lyrics:
          "[Verse]\nPhone on silent, got the work on loud\nBuilt it in the dark, never needed a crowd\nCold pizza breakfast, big plans for lunch\nTook a few losses and I rolled with the punch\n\n[Chorus]\nUp, up, never looking down\nSame two shoes all over this town\nUp, up, hear that sound\nTold you I'd be back around",
      },
      {
        style: "UK drill, fast male rap vocals, sliding 808 bass, sharp snares, dark piano",
        lyrics:
          "[Verse]\nRain on the block and my hood's up high\nLast bus gone so I'm walking by\nHeadphones in, got the city on mute\nBig dreams stuffed in a second-hand suit\n\n[Chorus]\nStep by step, I don't rush, I don't run\nStep by step till the day's all done\nStep by step, let them talk, let them stare\nStep by step and I'm nearly there",
      },
      {
        style: "Melodic rap, smooth emotional male vocals, soft synth pads, warm guitar loop, trap drums",
        lyrics:
          "[Verse]\nI still know your number but I never press call\nGot your name in a song that I hid from you all\nEverybody's asking why I stay up so late\nI'm just telling the ceiling that it's worth the wait\n\n[Chorus]\nI'll be okay, I'll be okay\nGive me a beat and a rainy day\nI'll be okay, I'll be okay\nPut it in a song and it floats away",
      },
    ],
    how: {
      title: "How to make a rap song",
      steps: [
        { title: "Write your bars", text: "Six to eight lines make a verse. Keep each to one breath, about 8 to 12 syllables, and rhyme the last word of every pair." },
        { title: "Pick the beat", text: "Tap one above or describe your own: the drums, the bass, the mood and the kind of voice." },
        { title: "Make it, then make it again", text: "Every version comes out different. Make two or three and keep the one with the best flow." },
      ],
    },
    tips: {
      title: "Getting a better flow",
      list: [
        { title: "Short lines win", text: "A line that's too full gets rushed or loses words. Cut it in two." },
        { title: "Bring the hook back", text: "Write the chorus once and paste it after each verse. It's what people remember." },
        { title: "Say which voice", text: "“Male rap vocals”, “female rap vocals”, “deep voice”. Otherwise the AI decides for itself." },
        { title: "Only want the beat?", text: "Leave the lyrics empty and you get an instrumental to rap over yourself." },
      ],
    },
    faq: [
      { q: "Is this AI rap generator free?", a: "Yes. No account, no credits and no daily limit. Make as many rap songs as you want and download them as MP3 or WAV." },
      { q: "Does it write the rap for me?", a: "It raps the words you give it. If you have none yet, tap Try an example and swap the lines for your own." },
      { q: "Can I pick a male or female rapper?", a: "Yes. Say it in the Sound box, for example “female rap vocals” or “deep male rap vocals”." },
      { q: "Can it rap in other languages?", a: "Yes, over 30, including Spanish, French, German, Polish and Portuguese. Just write the lyrics in that language." },
      { q: "Can it copy a famous rapper's voice?", a: "No. Describe what you like about the sound instead: the drums, the mood and the kind of voice." },
      { q: "Can I use the track in my videos?", a: "Yes, in your videos, streams and projects. Use lyrics you have the right to use, and check the platform's rules on AI-made music." },
    ],
  },

  {
    slug: "diss-track-generator",
    link: "Diss track generator",
    title: "Free Diss Track Generator – Lyrics, Beat and Vocals",
    description: "Type a name and get a diss track with their name in it: lyrics, beat and rap vocals. Free AI diss track generator, no sign up, made for friends who can take a joke.",
    h1: "Free Diss Track Generator",
    lede: "Type a name, get a roast, hear it rapped over a hard beat. Free, no account, made for friends who can take a joke.",
    promises: FREE,
    fill: {
      title: "Who are we roasting?",
      button: "Write the diss",
      note: "Keep it to things you'd both laugh about. Bullying is against our terms.",
      blanks: [
        { id: "name", label: "Their name", hint: "Dave", must: true },
        { id: "bad", label: "What are they bad at?", hint: "parking" },
        { id: "always", label: "What do they always do?", hint: "show up late" },
      ],
      sets: [
        {
          style: "Hard trap diss track, aggressive male rap vocals, dark piano, heavy 808 bass, rolling hi-hats",
          lyrics:
            "[Verse]\nListen up {name}, I've been keeping a list\nEvery single shot that you took, you missed\nTalk about {bad} like you wrote the whole book\nThen I saw you try it, now I can't even look\nYou always {always}, it's your only routine\nWorst comeback artist that this town's ever seen\n\n[Chorus]\n{name}, {name}, take a seat\nCan't keep up with your own two feet\n{name}, {name}, hear that sound\nThat's the whole room laughing when you come around",
        },
        {
          style: "Boom bap diss track, witty male rap vocals, dusty drums, funky bass line, record scratches",
          lyrics:
            "[Verse]\nWho told you {bad} was a thing you could do?\nThey were being nice, and they laughed at you too\nYou always {always}, we could set the clock by it\nSay you're gonna change but you never even try it\nYour best jokes, {name}, are all out on loan\nEven your reflection wants to leave you alone\n\n[Chorus]\nOh {name}, nice try\nThe bar was on the floor and you still walked by\nOh {name}, it's true\nWe wrote a whole song and it's all about you",
        },
        {
          style: "UK drill diss track, fast confident rap vocals, sliding 808 bass, sharp snares, tense strings",
          lyrics:
            "[Verse]\n{name} walks in with a face like a Monday\nPromised us the world, said it's coming here one day\nCouldn't win at {bad} if you played on your own\nYou always {always}, then you blame it on your phone\nAll that big talk and there's nothing behind it\nLooked for your best side, still trying to find it\n\n[Chorus]\nSit down {name}, that's enough\nAll of the noise and none of the stuff\nSit down {name}, take a break\nEven your excuses are starting to ache",
        },
      ],
    },
    looks: {
      title: "Pick the beat",
      list: [
        { name: "Hard trap", text: "Dark piano, big 808s, no mercy.", style: "Hard trap diss track, aggressive male rap vocals, dark piano, heavy 808 bass, rolling hi-hats" },
        { name: "Boom bap", text: "Old school battle rap with room for punchlines.", style: "Boom bap diss track, witty male rap vocals, dusty drums, funky bass line, record scratches" },
        { name: "Drill", text: "Fast, tense and a little bit scary.", style: "UK drill diss track, fast confident rap vocals, sliding 808 bass, sharp snares, tense strings" },
        { name: "Female battle rap", text: "Calm, confident and much worse for them.", style: "Hip hop diss track, confident female rap vocals, punchy drums, brass stabs, deep bass" },
        { name: "Sweet kids' song", text: "The meaner the words, the funnier the ukulele.", style: "Cheerful children's song, happy group vocals, ukulele, xylophone, hand claps, funny" },
        { name: "Epic opera", text: "A full choir, for someone who can't park.", style: "Epic opera, dramatic male and female vocals, thundering drums, soaring strings, choir" },
      ],
    },
    how: {
      title: "How to make a diss track",
      steps: [
        { title: "Fill in the three boxes", text: "A name, what they're bad at and something they always do. Press the button and a first set of lyrics is written for you." },
        { title: "Make it personal", text: "Change any line you like. Small true things are funnier than big insults." },
        { title: "Press Make my song", text: "Listen, try it on another beat, then download the MP3 and send it." },
      ],
    },
    tips: {
      title: "What makes a good diss",
      list: [
        { title: "Be specific", text: "“You still owe me for that pizza” beats any insult you can find online." },
        { title: "Save the best line for the chorus", text: "It comes back again and again. Put the bit everyone will sing at them there." },
        { title: "Roast habits, not people", text: "Being late, losing at games, burning toast. Leave out looks, family and anything that would really hurt." },
        { title: "Let them answer", text: "Send them this page. A diss track is better with a reply." },
      ],
    },
    faq: [
      { q: "Is the diss track generator free?", a: "Yes. No account, no credits, no limit. Make one for everyone in the group chat." },
      { q: "Does it write the lyrics too?", a: "Yes. Fill in the boxes and you get a verse and a chorus with their name in it. Press the button again for other words, or paste lyrics of your own." },
      { q: "Can I get only the lyrics?", a: "Yes. Copy them out of the lyrics box. You don't have to make the song." },
      { q: "Can I make a diss track about a friend?", a: "That's what it's for, as long as you'd both laugh. Using it to bully, threaten or harass someone is against our terms." },
      { q: "Can it use a famous rapper's voice?", a: "No, and it can't use your friend's voice either. You choose the kind of voice, like deep, fast or female." },
      { q: "How long can the track be?", a: "Up to 3 minutes. One verse and a chorus come to about 45 seconds, which is plenty for a chat." },
    ],
  },

  {
    slug: "phonk-maker",
    wordless: true,
    link: "Phonk maker",
    title: "Free Phonk Maker – AI Phonk Generator, No Sign Up",
    description: "Make drift phonk, Brazilian phonk or dark Memphis phonk from a few words. Free AI phonk maker, unlimited tracks, no sign up, MP3 and WAV download.",
    h1: "Free AI Phonk Maker",
    lede: "Drift, Brazilian, or dark and slow. Pick a kind of phonk and get a full track, free and with no account.",
    promises: ["No sign up", "No credits", "Unlimited tracks"],
    style: "Drift phonk, distorted cowbell melody, heavy 808 bass, fast hi-hats, dark and aggressive",
    looks: {
      title: "Pick your phonk",
      list: [
        { name: "Drift phonk", text: "Cowbells, distortion and bass. The one from the car videos.", style: "Drift phonk, distorted cowbell melody, heavy 808 bass, fast hi-hats, dark and aggressive" },
        { name: "Brazilian phonk", text: "A funk beat and a kick that hits like a door.", style: "Brazilian phonk, funk beat, hard distorted kick, chopped vocal shouts, cowbell, energetic" },
        { name: "Memphis phonk", text: "Tape hiss, horror piano and a deep voice.", style: "Memphis phonk, deep male rap vocals, lo-fi tape hiss, dark horror piano, old school 808 drums" },
        { name: "House phonk", text: "A straight club kick under the cowbell.", style: "House phonk, four-on-the-floor kick, cowbell lead, rolling bass, club energy" },
        { name: "Slowed", text: "Heavy reverb and sub bass for late nights.", style: "Slowed phonk, heavy reverb, deep sub bass, dreamy pads, dark and moody" },
        { name: "Gym phonk", text: "Fast, loud and angry, with a choir behind it.", style: "Aggressive phonk, hard distorted bass, fast cowbell melody, epic choir, intense" },
      ],
    },
    examples: [
      { style: "Memphis phonk, deep male rap vocals, lo-fi tape hiss, dark horror piano, old school 808 drums", lyrics: "[Verse]\nMidnight engine, headlights low\nNobody out here but the ones we know\nSmoke on the road and the bass in my chest\nCity never sleeps and I don't need rest\n\n[Chorus]\nRide slow, ride slow\nLet the whole block know\nRide slow, ride slow\nTurn it up and go" },
      { style: "Drift phonk, distorted cowbell melody, heavy 808 bass, chopped male vocals, dark and aggressive", lyrics: "[Verse]\nSideways round the corner, tyres on fire\nNeedle in the red and it's climbing higher\n\n[Chorus]\nDrift, drift, never let go\nDrift, drift, feel the road\nDrift, drift, never let go\nDrift, drift, feel the road" },
    ],
    how: {
      title: "How to make phonk with AI",
      steps: [
        { title: "Pick a kind", text: "Tap one above or write your own. “Distorted” and “cowbell” are the two words that matter most." },
        { title: "Leave the lyrics empty", text: "Most phonk has no singing. For a Memphis track, add a few short rap lines." },
        { title: "Set the speed", text: "Open More options and set the tempo. Around 130 to 160 suits drift phonk. Then press Make my song." },
      ],
    },
    tips: {
      title: "Phonk tips",
      list: [
        { title: "Ask for dirt", text: "Without the word “distorted” the bass can come out too clean." },
        { title: "One lead is enough", text: "Cowbell or synth, not both. The melody works because it's simple." },
        { title: "Make five, keep one", text: "The melody is new every time, and tries are free. Stop when one sticks in your head." },
        { title: "Go short for edits", text: "30 seconds is enough for most clips, and it's the quickest to make." },
      ],
    },
    faq: [
      { q: "Is this phonk maker free?", a: "Yes. No account, no credits and no limit on how many tracks you make or download." },
      { q: "Can it make Brazilian phonk?", a: "Yes. Tap Brazilian phonk above, or write “Brazilian phonk, funk beat, hard distorted kick” in the Sound box." },
      { q: "What tempo is phonk?", a: "Drift phonk usually sits somewhere around 130 to 160 BPM. You can set the tempo under More options or leave it on Auto." },
      { q: "Can I add vocals?", a: "Yes. Write a few short lines in the lyrics box and add “deep male rap vocals” to the sound." },
      { q: "Can I use it in car edits and TikToks?", a: "Yes, you can use what you make in your videos and projects. Check the platform's own rules on AI-made music." },
      { q: "Does it use samples from other songs?", a: "No. It makes new music from your description." },
    ],
  },

  {
    slug: "ai-beat-maker",
    wordless: true,
    link: "Beat maker",
    title: "Free AI Beat Maker – Trap, Hip Hop and Drill, No Sign Up",
    description: "Describe a beat and get it, ready to rap over. Free AI beat maker for trap, boom bap, drill, R&B and more. Set the BPM and key, download WAV, no sign up.",
    h1: "Free AI Beat Maker",
    lede: "Describe a beat and get it, ready to rap or sing over. Set the tempo and key, make as many as you like, no account.",
    promises: ["No sign up", "No credits", "Unlimited beats"],
    style: "Dark trap beat, heavy 808 bass, rolling hi-hats, eerie bell melody",
    looks: {
      title: "Pick a beat",
      list: [
        { name: "Trap", text: "Heavy 808s, rolling hi-hats, a bell on top.", style: "Dark trap beat, heavy 808 bass, rolling hi-hats, eerie bell melody" },
        { name: "Boom bap", text: "Dusty kick and snare with a jazz loop.", style: "Boom bap beat, dusty kick and snare, jazzy piano loop, upright bass, vinyl crackle" },
        { name: "Drill", text: "Sliding bass, off-beat snares, dark strings.", style: "UK drill beat, sliding 808 bass, sharp off-beat snares, dark strings" },
        { name: "R&B", text: "Slow and warm, with space for a voice.", style: "Slow R&B beat, warm electric piano, deep sub bass, soft finger snaps, smooth" },
        { name: "Afrobeats", text: "Bouncy percussion and a bright guitar.", style: "Afrobeats instrumental, bouncy percussion, warm guitar loop, log drum, feel-good groove" },
        { name: "Reggaeton", text: "The dembow rhythm, ready for summer.", style: "Reggaeton beat, dembow rhythm, deep bass, catchy synth melody, summer feel" },
      ],
    },
    how: {
      title: "How to make a beat with AI",
      steps: [
        { title: "Pick a style", text: "Tap one above, then change the words: another instrument, another mood." },
        { title: "Leave the lyrics empty", text: "No lyrics means no vocals, so you get the beat on its own." },
        { title: "Set tempo and key", text: "Both are under More options. Set them if you already have a verse, or leave them on Auto." },
      ],
    },
    tips: {
      title: "Better beats",
      list: [
        { title: "Drums first", text: "Start with the drums and the bass, then add one melody. Three or four things are plenty." },
        { title: "Leave room for the voice", text: "Words like “sparse”, “simple melody” or “laid-back” keep the middle free for you." },
        { title: "Make a batch", text: "Set Versions to 3 and make a few rounds. Ten beats, two good ones: that's a normal day." },
        { title: "Take the WAV", text: "If you're recording over it, download WAV instead of MP3. It's the full quality file." },
      ],
    },
    faq: [
      { q: "Is the AI beat maker free?", a: "Yes. No account, no credits and no limit on beats or downloads." },
      { q: "Can I choose the BPM and the key?", a: "Yes, both are under More options, from 40 to 220 BPM and in any key." },
      { q: "Can I get the drums and bass as separate files?", a: "No. You get one finished stereo file, as MP3 or WAV." },
      { q: "Can it make a type beat?", a: "Leave the artist's name out and describe the sound you mean: the drums, the mood, the melody and the tempo." },
      { q: "Can I rap over it and post it?", a: "Yes, you can use the beats in your songs, videos and projects. Check the rules of the platform you post on, as some have policies on AI-made music." },
      { q: "How long is a beat?", a: "From 30 seconds up to 3 minutes." },
    ],
  },

  {
    slug: "lofi-generator",
    wordless: true,
    link: "Lofi generator",
    title: "Free AI Lofi Generator – Study Beats, No Sign Up",
    description: "Make your own lofi beats to study, relax or stream to. Free AI lofi generator: soft drums, warm piano, rain and vinyl. Unlimited tracks, no sign up.",
    h1: "Free AI Lofi Generator",
    lede: "Soft drums, warm piano, a bit of rain. Make your own lofi beats to study, sleep or stream to, free and with no account.",
    promises: ["No sign up", "No credits", "Unlimited tracks"],
    style: "Lo-fi hip hop, dusty vinyl crackle, mellow jazz piano, soft boom bap drums, warm and relaxed",
    looks: {
      title: "Pick a mood",
      list: [
        { name: "Study", text: "Jazz piano and soft drums that stay in the background.", style: "Lo-fi hip hop, dusty vinyl crackle, mellow jazz piano, soft boom bap drums, warm and relaxed" },
        { name: "Rainy day", text: "Rain on the window and a sleepy electric piano.", style: "Lo-fi hip hop, rain sounds, sleepy electric piano, soft brushed drums, cosy" },
        { name: "Sleep", text: "No drums, only pads and slow piano.", style: "Lo-fi ambient, soft pads, gentle slow piano, no drums, very calm" },
        { name: "Jazzhop", text: "Upright bass, a quiet saxophone and brushes.", style: "Jazzhop, upright bass, soft saxophone, brushed drums, vinyl crackle, laid-back" },
        { name: "Night drive", text: "Warm synths and a slow beat for the way home.", style: "Lo-fi chillwave, warm analog synths, slow drum machine, deep soft bass, nostalgic" },
        { name: "Lofi with vocals", text: "A quiet voice over guitar. Add a few lines of lyrics.", style: "Lo-fi hip hop, breathy female vocals, mellow guitar, soft drums, intimate" },
      ],
    },
    examples: [
      { style: "Lo-fi hip hop, breathy female vocals, mellow guitar, soft drums, intimate", lyrics: "[Verse]\nTwo sugars in and the window's grey\nI told myself I'd write today\nThe page is blank but the tea is warm\nI'll start again when I've slept off the storm\n\n[Chorus]\nSlowly, slowly\nNothing's in a hurry here\nSlowly, slowly\nLet the evening disappear" },
    ],
    how: {
      title: "How to make lofi",
      steps: [
        { title: "Pick a mood", text: "Tap one above, or write your own: an instrument, a texture like vinyl or rain, and a feeling." },
        { title: "Leave the lyrics empty", text: "That gives you an instrumental. If you want a voice, write four quiet lines." },
        { title: "Make a playlist", text: "Set the length to 3 minutes and make a few at a time. Twenty tracks is an hour of music." },
      ],
    },
    tips: {
      title: "What makes it lofi",
      list: [
        { title: "A bit of dirt", text: "“Vinyl crackle”, “tape hiss” and “dusty” do more than any instrument." },
        { title: "Slow drums", text: "Set the tempo to around 70 to 90 under More options." },
        { title: "Two instruments", text: "Piano and bass, or guitar and pads. Add a third and it stops being background music." },
        { title: "Soft words", text: "“Mellow”, “sleepy”, “cosy”, “relaxed”. The AI takes moods seriously." },
      ],
    },
    faq: [
      { q: "Is the lofi generator free?", a: "Yes. No account, no credits, and you can make as many tracks as you like." },
      { q: "Can I make an hour of lofi?", a: "One track is up to 3 minutes. Make twenty and put them in a playlist: there is no limit, it only takes a little time." },
      { q: "Can it turn a song I have into lofi?", a: "No. It makes new tracks from a description. It doesn't convert existing songs." },
      { q: "Can I use it on stream or on YouTube?", a: "Yes, you can use what you make in your streams and videos. Check the platform's own rules on AI-made music." },
      { q: "Which tempo is lofi?", a: "Mostly somewhere around 70 to 90 BPM. You can set it under More options or leave it on Auto." },
      { q: "Does it have rain sounds?", a: "Add “rain sounds” to the description. It doesn't come through every time, so make two or three versions." },
    ],
  },

  {
    slug: "instrumental-generator",
    wordless: true,
    link: "Instrumental generator",
    title: "Free AI Instrumental Generator – Music Without Vocals",
    description: "Describe the music and get an instrumental with no vocals, for videos, games, podcasts or singing over. Free AI instrumental generator, unlimited, no sign up.",
    h1: "Free AI Instrumental Generator",
    lede: "Describe the music and get a track with no vocals, for videos, games, podcasts or to sing over. Free, with no account.",
    promises: ["No sign up", "No credits", "Unlimited tracks"],
    style: "Cinematic instrumental, soft piano, slow strings, hopeful build, no vocals",
    looks: {
      title: "Pick a kind of music",
      list: [
        { name: "Cinematic", text: "Piano and strings that slowly build.", style: "Cinematic instrumental, soft piano, slow strings, hopeful build, no vocals" },
        { name: "Acoustic", text: "Warm guitar for vlogs, recipes and travel.", style: "Acoustic instrumental, fingerpicked guitar, light percussion, warm and sunny" },
        { name: "Upbeat", text: "Claps and bright guitar for product videos.", style: "Upbeat instrumental pop, bright guitar, hand claps, bouncy bass, positive" },
        { name: "Electronic", text: "Clean synths for tech, gaming and intros.", style: "Modern electronic instrumental, pulsing synths, clean drums, driving bass" },
        { name: "Epic", text: "Big drums and brass for trailers.", style: "Epic orchestral instrumental, thundering drums, brass, soaring strings, heroic" },
        { name: "Solo piano", text: "One piano and nothing else.", style: "Solo grand piano instrumental, emotional, slow, intimate" },
      ],
    },
    how: {
      title: "How to make an instrumental",
      steps: [
        { title: "Leave the lyrics empty", text: "No words means no vocals. That's the whole trick." },
        { title: "Describe the scene", text: "What it's for helps as much as the genre: “calm piano for a cooking video”." },
        { title: "Pick the length", text: "30 seconds for an intro, up to 3 minutes for a full scene. Download MP3 or WAV." },
      ],
    },
    tips: {
      title: "Where people use them",
      list: [
        { title: "Under a voice", text: "For podcasts and explainers ask for “simple” and “soft”, so it doesn't fight with the speaker." },
        { title: "In a game", text: "Make one track for the menu, one for exploring and one for the boss, with the same instruments in all three." },
        { title: "To sing over", text: "Set the tempo and key under More options so it fits your voice." },
        { title: "As a demo", text: "Hear an arrangement idea in a minute before you record it for real." },
      ],
    },
    faq: [
      { q: "Is the instrumental generator free?", a: "Yes. No account, no credits and no limit on tracks or downloads." },
      { q: "Can it take the vocals out of a song?", a: "No. This makes new instrumentals. To get the instrumental of an existing song you need a vocal remover." },
      { q: "Can I use the music in my videos?", a: "Yes, in your videos, streams and projects. Check the platform's own rules on AI-made music." },
      { q: "What if I hear a voice in it?", a: "Add “no vocals” to the description and make it again. It happens now and then." },
      { q: "Can I choose the key and tempo?", a: "Yes, both are under More options." },
      { q: "Can I get separate files for each instrument?", a: "No. You get one finished stereo file, as MP3 or WAV." },
    ],
  },

  {
    slug: "ai-birthday-song-generator",
    link: "Birthday song generator",
    title: "Free Birthday Song Generator With Name – No Sign Up",
    description: "Type their name and get a birthday song made for them, sung with their name in it. Free AI birthday song generator, no sign up, download the MP3 and send it.",
    h1: "Free AI Birthday Song Generator",
    lede: "Type their name, pick a style, and get a birthday song that's all about them. Free, no account, ready to send.",
    promises: FREE,
    fill: {
      title: "Who's the birthday song for?",
      button: "Write the birthday song",
      blanks: [
        { id: "name", label: "Their name", hint: "Emma", must: true },
        { id: "loves", label: "Something they love", hint: "strong coffee" },
        { id: "age", label: "Turning (optional)", hint: "30", optional: true },
      ],
      sets: [
        {
          style: "Happy birthday pop song, cheerful group vocals, bright ukulele, hand claps, party feel",
          lyrics:
            "[Verse]\n{name}, wake up, it's finally here\nThe very best day of the whole long year\n{age} candles burning, hide the smoke alarm\nNobody does it with quite as much charm{age?}\nWe've got your favourite people, got {loves} too\nEverybody came here just for you\n\n[Chorus]\nHappy birthday {name}, sing it loud\nHappy birthday {name}, wave to the crowd\nBlow out the candles, make a wish or two\nThis whole song is just for you",
        },
        {
          style: "Powerful rock anthem, raspy male vocals, crunchy guitars, big drums, stadium chorus, party feel",
          lyrics:
            "[Verse]\nTurn up the lights and turn up the sound\n{name} is the loudest name in this town\n{age} years of trouble and there's more to come\nTell all the neighbours to bring us a drum{age?}\nRunning on {loves} and a little bit of luck\nSomebody stop me before I'm dancing on the truck\n\n[Chorus]\nIt's your birthday, {name}, hear us shout\nIt's your birthday, {name}, let it out\nOne more year and the best one yet\nThis is a night that we won't forget",
        },
        {
          style: "Cute kids song, happy children singing, bouncy piano, xylophone, playful",
          lyrics:
            "[Verse]\nWho's got the cake with the candles on top?\nWho's got a smile that is never gonna stop?\nWho loves {loves} more than anyone we know?\nIt's {name}, it's {name}, now ready, steady, go!\n\n[Chorus]\nHip hip hooray for {name} today\nClap your hands and shout hooray\nHip hip hooray, it's time to play\nIt's {name}'s birthday, hip hooray",
        },
      ],
    },
    looks: {
      title: "Pick a style",
      list: [
        { name: "Party pop", text: "Ukulele, claps and everyone singing.", style: "Happy birthday pop song, cheerful group vocals, bright ukulele, hand claps, party feel" },
        { name: "Rock", text: "Big guitars for someone who's still got it.", style: "Powerful rock anthem, raspy male vocals, crunchy guitars, big drums, stadium chorus, party feel" },
        { name: "For kids", text: "Bouncy piano, xylophone and children singing.", style: "Cute kids song, happy children singing, bouncy piano, xylophone, playful" },
        { name: "Country", text: "Banjo, fiddle and a warm voice.", style: "Happy country song, warm male vocals, banjo, fiddle, acoustic guitar, foot stomps" },
        { name: "Reggae", text: "Sunshine, even in November.", style: "Reggae birthday song, relaxed male vocals, offbeat guitar, deep bass, sunny" },
        { name: "Sweet and slow", text: "Piano and a soft voice, for mum or someone special.", style: "Tender piano ballad, soft female vocals, gentle strings, heartfelt" },
      ],
    },
    how: {
      title: "How to make a birthday song",
      steps: [
        { title: "Type their name", text: "Add something they love, and their age if they won't mind. The lyrics are written for you." },
        { title: "Add your own line", text: "An inside joke, the dog's name, that holiday. One real detail makes the whole song." },
        { title: "Make it and send it", text: "Press Make my song, download the MP3 and send it like any other file." },
      ],
    },
    tips: {
      title: "Make it land",
      list: [
        { title: "Say the name a lot", text: "Hearing your own name sung is the best part. Once in every chorus line is not too much." },
        { title: "Spell it the way it sounds", text: "If the name comes out wrong, write it by ear in the lyrics: “Shivawn” for Siobhan." },
        { title: "Keep it short", text: "Under a minute is perfect for a message. One verse and a chorus is enough." },
        { title: "Make two styles", text: "The same words as rock and as a kids' song. Send the funny one first." },
      ],
    },
    faq: [
      { q: "Does it really sing the name?", a: "Yes. The name is part of the lyrics, so it's sung like any other word. If it sounds off, spell it the way you say it." },
      { q: "Is the birthday song generator free?", a: "Yes. No account, no credits, no watermark, and you can make as many as you need." },
      { q: "Is it the normal “Happy Birthday” tune?", a: "No. Every song gets its own new melody, so nobody else has the same one." },
      { q: "Can I make it in another language?", a: "Yes. Write or paste the words in that language. It sings in over 30." },
      { q: "How do I send it?", a: "Download the MP3 and attach it to a message or an email, like a photo." },
      { q: "How long does it take?", a: "The first song needs a one-time download of about 2 to 4 GB, so don't start five minutes before the party. After that a short song takes seconds on a fast computer." },
    ],
  },

  {
    slug: "ai-love-song-generator",
    link: "Love song generator",
    title: "Free AI Love Song Generator – With Their Name, No Sign Up",
    description: "Turn your story into a love song with their name in it. Free AI love song generator for anniversaries, weddings and Valentine's Day. No sign up, MP3 download.",
    h1: "Free AI Love Song Generator",
    lede: "Their name, where you met and one small thing you love. Get a song about the two of you, free and with no account.",
    promises: FREE,
    fill: {
      title: "Who is it for?",
      button: "Write the love song",
      note: "Your words stay in your browser. Nobody else sees them.",
      blanks: [
        { id: "name", label: "Their name", hint: "Sam", must: true },
        { id: "place", label: "Where you met", hint: "a rainy bus stop" },
        { id: "thing", label: "A small thing you love", hint: "the way you laugh" },
      ],
      sets: [
        {
          style: "Acoustic love song, warm male vocals, fingerpicked guitar, soft strings, tender",
          lyrics:
            "[Verse]\nI still remember {place}\nI still remember the look on your face\nI didn't know then what I know now\nThat you'd change everything, somehow\n\n[Chorus]\n{name}, it was always you\nIn every little thing I do\n{name}, if you only knew\nI love {thing}, and the rest of you too",
        },
        {
          style: "Slow R&B love song, smooth soulful vocals, warm electric piano, deep bass, finger snaps",
          lyrics:
            "[Verse]\nCoffee for two and the radio low\nThere's something, {name}, that I want you to know\nSince {place} I've not been the same\nMy heart keeps time to the sound of your name\n\n[Chorus]\nOh {name}, stay a little longer\nEvery day with you makes me stronger\nOh {name}, it's easy to see\nIt's {thing} that does it for me",
        },
        {
          style: "Country love song, gentle male and female duet, acoustic guitar, pedal steel, heartfelt",
          lyrics:
            "[Verse]\nI'm no good with flowers, I'm no good with cards\nSo I wrote you a song and I tried really hard\nIt starts at {place} and it ends at our door\nAnd each time I sing it I love you some more\n\n[Chorus]\nThis one's for you, {name}, nobody else\nI've kept all these words on the very top shelf\nI love {thing}, I love how we are\nThis one's for you, {name}, near or far",
        },
      ],
    },
    looks: {
      title: "Pick a style",
      list: [
        { name: "Acoustic", text: "One guitar and a warm voice.", style: "Acoustic love song, warm male vocals, fingerpicked guitar, soft strings, tender" },
        { name: "Soul and R&B", text: "Slow, smooth and close.", style: "Slow R&B love song, smooth soulful vocals, warm electric piano, deep bass, finger snaps" },
        { name: "Piano ballad", text: "For the first dance, or for saying sorry.", style: "Emotional piano ballad, heartfelt female vocals, solo grand piano, soft strings" },
        { name: "Country duet", text: "Two voices and a pedal steel.", style: "Country love song, gentle male and female duet, acoustic guitar, pedal steel, heartfelt" },
        { name: "80s power ballad", text: "Big drums, bigger feelings.", style: "80s power ballad, powerful male vocals, gated drums, soaring electric guitar, synth pads" },
        { name: "Bossa nova", text: "Soft, warm and a little bit in love.", style: "Bossa nova, soft breathy female vocals, nylon guitar, light percussion, romantic" },
      ],
    },
    how: {
      title: "How to make a love song",
      steps: [
        { title: "Fill in the three boxes", text: "Their name, where you met, and one small thing. The lyrics are written for you." },
        { title: "Change what isn't true", text: "Swap a line for something only the two of you would understand. That's the line they'll remember." },
        { title: "Make a few versions", text: "Every one has its own melody. Pick the one that gives you goosebumps and download it." },
      ],
    },
    tips: {
      title: "Say it better",
      list: [
        { title: "Small beats big", text: "“You always leave me the last bite” says more than “you are my everything”." },
        { title: "One story", text: "A place, a day, a thing that happened. Leave the rest for the next song." },
        { title: "Pick a voice close to yours", text: "“Warm male vocals” or “soft female vocals”. It feels more like it's from you." },
        { title: "Give it a moment", text: "Play it in the car, over breakfast, or at the end of a video of your photos." },
      ],
    },
    faq: [
      { q: "Is the love song generator free?", a: "Yes. No account, no credits, and you can make as many versions as you like." },
      { q: "Will it sing their name?", a: "Yes, it's part of the lyrics. If it comes out wrong, spell it the way it sounds." },
      { q: "Can I use it at our wedding?", a: "Yes. Download the WAV for the best sound and give it to whoever is doing the music." },
      { q: "Is what I write private?", a: "Yes. The song is made on your own device and your lyrics never leave your browser." },
      { q: "Can I write all the lyrics myself?", a: "Yes. Skip the boxes and paste your own words, or a letter you once wrote." },
      { q: "Can it be in another language?", a: "Yes, over 30. Write the words in the language you two speak." },
    ],
  },

  {
    slug: "ai-country-song-generator",
    link: "Country song generator",
    title: "Free AI Country Song Generator – No Sign Up, Unlimited",
    description: "Trucks, heartbreak or your own back porch: write the words, pick the sound and hear it sung. Free AI country song generator with vocals, no sign up.",
    h1: "Free AI Country Song Generator",
    lede: "Trucks, heartbreak or your own back porch. Write the words, pick the sound and hear it sung, free and with no account.",
    promises: FREE,
    style: "Classic country, warm male vocals, acoustic guitar, pedal steel, fiddle, small-town feel",
    looks: {
      title: "Pick your country",
      list: [
        { name: "Classic country", text: "Fiddle, pedal steel and a warm voice.", style: "Classic country, warm male vocals, acoustic guitar, pedal steel, fiddle, small-town feel" },
        { name: "Heartbreak ballad", text: "Slow, quiet and a little bit lonely.", style: "Slow country ballad, heartbroken female vocals, acoustic guitar, soft pedal steel, sad" },
        { name: "Outlaw country", text: "Gravel in the voice, dust on the boots.", style: "Outlaw country, gravelly male vocals, twangy electric guitar, stomping drums, gritty" },
        { name: "Bluegrass", text: "Banjo and mandolin at full speed.", style: "Fast bluegrass, harmony vocals, banjo, mandolin, fiddle, upright bass, lively" },
        { name: "Country rock", text: "Loud guitars and a chorus for the whole bar.", style: "Country rock, powerful male vocals, crunchy guitars, big drums, singalong chorus" },
        { name: "Country pop", text: "Clean, sunny and made for the radio.", style: "Modern country pop, bright female vocals, acoustic guitar, hand claps, sunny" },
      ],
    },
    examples: [
      {
        style: "Classic country, warm male vocals, acoustic guitar, pedal steel, fiddle, small-town feel",
        lyrics:
          "[Verse]\nMy old truck's got more rust than paint\nMy dog's no angel but he thinks he's a saint\nThe creek's running low and the bills running high\nBut I've got a porch and a wide open sky\n\n[Chorus]\nThat's all right, that's all right by me\nBoots on the rail and a glass of sweet tea\nYou can keep the city, keep the noise and the light\nI'm home tonight, and that's all right",
      },
      {
        style: "Slow country ballad, heartbroken female vocals, acoustic guitar, soft pedal steel, sad",
        lyrics:
          "[Verse]\nYou left your hat on the kitchen chair\nIt's been three weeks and it's still sitting there\nI set out two cups like I always do\nThen I pour one coffee and I think of you\n\n[Chorus]\nSome things leave slow and some things leave fast\nYou're the only goodbye that I couldn't get past\nThe radio's playing that song that we knew\nAnd every country song is a song about you",
      },
      {
        style: "Outlaw country, gravelly male vocals, twangy electric guitar, stomping drums, gritty",
        lyrics:
          "[Verse]\nRolled into town with a flat front tyre\nTwelve dollars left and a voice on fire\nPlayed every bar from here to the coast\nSlept in the van with a steel guitar ghost\n\n[Chorus]\nI'm a travelling song with a broken string\nGive me a stage and a little to sing\nI don't have much but I've got my sound\nAnd the road goes on when the sun goes down",
      },
    ],
    how: {
      title: "How to write a country song",
      steps: [
        { title: "Start with a real thing", text: "A truck, a porch light, your grandad's hat. Country songs are about things you can touch." },
        { title: "Pick the sound", text: "Tap a kind of country above, then add the voice you hear in your head." },
        { title: "Make it and listen", text: "If the chorus doesn't stick, make it again. The melody is new every time." },
      ],
    },
    tips: {
      title: "What makes it country",
      list: [
        { title: "Tell one story", text: "A morning, a fight, a drive home. One is enough for three minutes." },
        { title: "Keep the chorus plain", text: "Words your uncle would use. If he can sing it after hearing it once, it's done." },
        { title: "Name the instruments", text: "“Pedal steel”, “fiddle” and “banjo” do more than the word “country” on its own." },
        { title: "Turn the last line", text: "Let the final line change what the first one meant. That's the oldest trick in Nashville." },
      ],
    },
    faq: [
      { q: "Is the country song generator free?", a: "Yes. No account, no credits and no limit on songs or downloads." },
      { q: "Does it sing with a country accent?", a: "Often, yes. It helps to write “country vocals” or “southern twang” in the Sound box. It differs from version to version." },
      { q: "Does it write the lyrics?", a: "It sings the words you give it. Tap Try an example for a finished country lyric and change the lines to your own story." },
      { q: "Can it do a duet?", a: "Yes. Ask for a “male and female duet” in the Sound box." },
      { q: "Can I make it sound like a famous singer?", a: "No. Describe the voice instead: gravelly, warm, high and lonesome." },
      { q: "Can I use the song?", a: "Yes, in your videos, streams and projects. Use lyrics you have the right to use." },
    ],
  },

  {
    slug: "ai-metal-song-generator",
    link: "Metal song generator",
    title: "Free AI Metal Song Generator – Heavy, Death and Power",
    description: "Heavy, thrash, death, power or doom: write the lyrics, pick the riffs and hear a full metal song. Free AI metal song generator, unlimited, no sign up.",
    h1: "Free AI Metal Song Generator",
    lede: "Heavy, thrash, death or doom. Write the words, pick the riffs and get a full metal song, free and with no account.",
    promises: FREE,
    style: "Heavy metal, powerful male vocals, down-tuned riffs, double kick drums, guitar solo",
    looks: {
      title: "Pick your metal",
      list: [
        { name: "Heavy metal", text: "Big riffs, a big voice and a solo.", style: "Heavy metal, powerful male vocals, down-tuned riffs, double kick drums, guitar solo" },
        { name: "Thrash", text: "Fast, angry and barely under control.", style: "Thrash metal, shouted aggressive male vocals, very fast palm-muted riffs, pounding drums" },
        { name: "Death metal", text: "Growls and blast beats.", style: "Death metal, deep growled vocals, down-tuned guitars, blast beats, brutal" },
        { name: "Power metal", text: "Dragons, choirs and very high notes.", style: "Power metal, soaring high male vocals, galloping guitars, epic choir, keyboards, triumphant" },
        { name: "Metalcore", text: "Screamed verses, a sung chorus, a breakdown.", style: "Metalcore, screamed verses, clean sung chorus, chugging guitars, heavy breakdown" },
        { name: "Doom", text: "Slow, huge and hopeless.", style: "Doom metal, slow heavy riffs, mournful male vocals, church organ, dark" },
      ],
    },
    examples: [
      {
        style: "Heavy metal, powerful male vocals, down-tuned riffs, double kick drums, guitar solo",
        lyrics:
          "[Verse]\nBlack clouds roll over broken towers\nWe have waited a thousand hours\nSteel in hand and a fire within\nLet the gates come down and the war begin\n\n[Chorus]\nBurn, burn, light up the night\nWe were born in the dark and we live for the fight\nBurn, burn, hear the thunder call\nWe will stand when the mountains fall",
      },
      {
        style: "Power metal, soaring high male vocals, galloping guitars, epic choir, keyboards, triumphant",
        lyrics:
          "[Verse]\nOver the ice where the old kings sleep\nThere is a promise that we must keep\nRide through the snow with the dawn on our heels\nHear the song of the turning wheels\n\n[Chorus]\nOn, on, to the edge of the world\nBanners of gold in the wind unfurled\nOn, on, till the stars are gone\nWe are the ones who will carry on",
      },
      {
        style: "Cheerful heavy metal, growled vocals, chugging guitars, double kick drums, funny",
        lyrics:
          "[Verse]\nI have searched the deepest drawer\nI have crawled across the floor\nThere were two when they went in\nNow the darkness keeps their twin\n\n[Chorus]\nWhere is my sock? Where is my sock?\nTaken by the spinning clock\nWhere is my sock? Hear me cry\nLost forever in the dry",
      },
    ],
    how: {
      title: "How to make a metal song",
      steps: [
        { title: "Write it big", text: "Storms, wars, monsters, or your lost sock. Metal takes everything seriously, which is why silly topics work so well." },
        { title: "Pick the riffs", text: "Tap a kind above. For harsh vocals say it plainly: “growled” or “screamed”." },
        { title: "Make a few versions", text: "Harsh vocals and solos change the most from one version to the next. Three tries usually gets you a good one." },
      ],
    },
    tips: {
      title: "Make it heavier",
      list: [
        { title: "Fewer words", text: "Short lines leave room for the riffs. Four strong words beat ten." },
        { title: "Shout the chorus", text: "One or two words, repeated. Think of a crowd with its fists up." },
        { title: "Ask for the drums", text: "“Double kick”, “blast beats” or “half-time breakdown” changes the whole song." },
        { title: "Give the solo room", text: "Pick 2 or 3 minutes. In 30 seconds there's no time for one." },
      ],
    },
    faq: [
      { q: "Is the metal song generator free?", a: "Yes. No account, no credits and no limit on songs or downloads." },
      { q: "Can it growl and scream?", a: "Yes, ask for “growled vocals” or “screamed vocals” in the Sound box. How harsh it gets differs, so make a few versions." },
      { q: "Can I make an instrumental?", a: "Yes. Leave the lyrics empty and you get riffs, drums and solos without a singer." },
      { q: "Does it write the lyrics?", a: "It sings the words you give it. Tap Try an example for finished lyrics and change them." },
      { q: "Can it sound like my favourite band?", a: "Leave the band's name out and describe the sound: the speed, the guitars, the drums and the voice." },
      { q: "How long can the song be?", a: "Up to 3 minutes." },
    ],
  },

  {
    slug: "ai-kpop-song-generator",
    link: "K-pop song generator",
    title: "Free AI K-Pop Song Generator – Korean or English Lyrics",
    description: "Write lyrics in Korean, English or both and hear a full K-pop song. Free AI K-pop song generator: girl group, boy group, ballads and more. No sign up.",
    h1: "Free AI K-Pop Song Generator",
    lede: "Write in Korean, in English or in both, and hear a full K-pop song. Free, as many as you like, and no account.",
    promises: FREE,
    style: "K-pop, bright female group vocals, punchy dance beat, synth bass, catchy hook",
    looks: {
      title: "Pick a concept",
      list: [
        { name: "Girl group", text: "Bright voices, a dance beat and a hook.", style: "K-pop, bright female group vocals, punchy dance beat, synth bass, catchy hook" },
        { name: "Boy group", text: "Hard drums, rap verses, a sung chorus.", style: "K-pop, energetic male group vocals, rap verses, hard-hitting drums, dark synths" },
        { name: "Drama ballad", text: "The song that plays when they finally meet.", style: "Korean drama ballad, emotional female vocals, piano, sweeping strings, slow" },
        { name: "Summer song", text: "Tropical, light and made for the beach.", style: "Summer K-pop, cheerful female vocals, tropical house beat, marimba, sunny" },
        { name: "Retro city pop", text: "Neon lights and an 80s bass line.", style: "Korean city pop, smooth female vocals, funky bass, 80s synths, night drive" },
        { name: "Girl crush", text: "Heavy bass, attitude and a rap break.", style: "K-pop, confident female rap and vocals, heavy bass, brass stabs, trap drums" },
      ],
    },
    examples: [
      {
        style: "K-pop, bright female group vocals, punchy dance beat, synth bass, catchy hook",
        lyrics: "[Verse]\n불빛이 켜지는 이 밤\n내 심장이 뛰는 소리\n아무도 몰래 적어 둔\n우리 둘만의 이야기\n\n[Chorus]\nShine, shine, 너와 나\n이 순간을 놓지 마\nShine, shine, 하늘 위로\n우린 함께 날아올라",
      },
      {
        style: "K-pop, energetic male group vocals, rap verses, hard-hitting drums, dark synths",
        lyrics:
          "[Verse]\nStep on the floor and the lights go blue\nEverybody move when the bass comes through\nOne, two, three, don't blink, don't fall\nWe came to take the wall\n\n[Chorus]\nRun it, run it, back to the start\nYou got the key and I got the heart\nRun it, run it, louder than before\nGive me one night, I'll give you more",
      },
      {
        style: "Korean drama ballad, emotional female vocals, piano, sweeping strings, slow",
        lyrics: "[Verse]\n첫눈이 내리던 그날\n아무 말도 못 했지만\n따뜻했던 너의 손을\n나는 아직 기억해\n\n[Chorus]\n기다릴게, 이 자리에서\n계절이 다 지나가도\n기다릴게, 네가 올 때까지\n눈이 다시 내릴 때까지",
      },
    ],
    how: {
      title: "How to make a K-pop song",
      steps: [
        { title: "Write the hook first", text: "Two or three English words, repeated, with Korean around them. That's the classic recipe." },
        { title: "Pick a concept", text: "Tap one above, then add details: the voices, the drums, the mood." },
        { title: "Make it", text: "The language is picked from your lyrics. If it guesses wrong, set Vocal language to Korean yourself." },
      ],
    },
    tips: {
      title: "Get the K-pop sound",
      list: [
        { title: "Ask for a group", text: "“Female group vocals” or “male group vocals” instead of one singer." },
        { title: "Add a rap part", text: "Put a verse of short, fast lines in the middle and add “rap verse” to the sound." },
        { title: "Write in Hangul", text: "It sings Korean best from Korean letters, not from romanised words." },
        { title: "Change the energy", text: "A quiet pre-chorus makes the chorus feel twice as big. There's a button for it above the lyrics." },
      ],
    },
    faq: [
      { q: "Can it sing in Korean?", a: "Yes. Write the lyrics in Korean and it sings them in Korean. Mixing in English lines works too." },
      { q: "Is the K-pop generator free?", a: "Yes. No account, no credits and no limit on songs or downloads." },
      { q: "I don't speak Korean. Can I still use it?", a: "Yes. Tap Try an example for Korean lyrics, or write in English and ask for the K-pop sound." },
      { q: "Can it copy my favourite group?", a: "No. Real singers' voices are off limits. Describe the concept, the voices and the beat instead." },
      { q: "Can several members sing?", a: "Ask for “group vocals” and it often layers several voices. You can't choose which voice sings which line." },
      { q: "Can I use it for a dance video?", a: "Yes, in your videos and projects. Check the platform's own rules on AI-made music." },
    ],
  },

  {
    slug: "ai-jingle-generator",
    link: "Jingle generator",
    title: "Free AI Jingle Generator – Hear Your Business Name Sung",
    description: "Type your business name and hear it sung in a catchy jingle for radio, videos or podcasts. Free AI jingle generator, no sign up, MP3 and WAV download.",
    h1: "Free AI Jingle Generator",
    lede: "Type your business name and hear it sung. Catchy jingles for radio, videos, podcasts and shops, free and with no account.",
    promises: ["No sign up", "No credits", "Unlimited jingles"],
    fill: {
      title: "What's it for?",
      button: "Write the jingle",
      blanks: [
        { id: "business", label: "Business or show name", hint: "Rosie's Bakery", must: true },
        { id: "what", label: "What people get", hint: "warm bread and cinnamon buns" },
        { id: "place", label: "Place or slogan (optional)", hint: "right by the station", optional: true },
      ],
      sets: [
        {
          style: "Catchy radio jingle, cheerful group vocals, hand claps, whistling, bright and upbeat",
          lyrics:
            "[Chorus]\n{business}, {business}\n{what}, waiting for you\n{business}, {business}\n{place}, come on through\n{business}, {business}{place?}\nTell your friends, bring them too",
        },
        {
          style: "Retro 50s jingle, doo-wop harmony vocals, upright bass, finger snaps, happy",
          lyrics:
            "[Verse]\nWho's got {what}?\nWe know, we know\n{place}, that's the spot{place?}\nLet's go, let's go\n\n[Chorus]\n{business}, oh yeah\nEverybody's going there\n{business}, oh yeah",
        },
        {
          style: "Short acoustic jingle, friendly male vocals, warm guitar, light percussion, feel-good",
          lyrics:
            "[Verse]\nSome days need {what}\nSome days need a friendly face\n{place}, you'll find us there{place?}\nCome on in, we saved your place\n\n[Chorus]\n{business}, {business}\nFeels a bit like home",
        },
      ],
    },
    looks: {
      title: "Pick a style",
      list: [
        { name: "Radio classic", text: "Claps, a whistle and everyone singing.", style: "Catchy radio jingle, cheerful group vocals, hand claps, whistling, bright and upbeat" },
        { name: "Retro 50s", text: "Doo-wop voices and finger snaps.", style: "Retro 50s jingle, doo-wop harmony vocals, upright bass, finger snaps, happy" },
        { name: "Warm acoustic", text: "A guitar and one friendly voice.", style: "Short acoustic jingle, friendly male vocals, warm guitar, light percussion, feel-good" },
        { name: "Modern pop", text: "Clean and bright, for apps and online shops.", style: "Modern pop jingle, bright female vocals, clean synths, bouncy beat, catchy" },
        { name: "Podcast intro", text: "A groove with the show's name on top.", style: "Funky podcast intro, soulful vocals, slap bass, tight drums, brass stabs" },
        { name: "Radio station ID", text: "Tight harmonies, loud and short.", style: "Radio station jingle, tight harmony group vocals, punchy drums, bright synth, energetic" },
      ],
    },
    how: {
      title: "How to make a jingle",
      steps: [
        { title: "Type the name", text: "Add what people get from you, and a place or slogan if you have one. The words are written for you." },
        { title: "Pick a style", text: "Think about where it will play. A dentist and a skate shop need different songs." },
        { title: "Make five, keep one", text: "Play them to someone who doesn't know what it's for. Keep the one they hum afterwards." },
      ],
    },
    tips: {
      title: "What makes a jingle stick",
      list: [
        { title: "The name, three times", text: "People need to remember who it was. Everything else is decoration." },
        { title: "Under ten words of message", text: "One promise, sung clearly. Opening hours belong on your website." },
        { title: "Use the best few seconds", text: "The shortest song here is 30 seconds. Cut out the part where the name is sung and use that." },
        { title: "Spell it the way it sounds", text: "If the name comes out wrong, write it by ear in the lyrics." },
      ],
    },
    faq: [
      { q: "Is the jingle generator free?", a: "Yes. No account, no credits and no limit. Make as many as it takes." },
      { q: "Does it sing my business name?", a: "Yes. It's part of the lyrics. For unusual names or initials, write them out the way you say them, like “bee and tee”." },
      { q: "Can I use the jingle for my business?", a: "Yes, you can use what you make in your own videos, streams and projects, the ones for your business too. Make sure the name and the words are yours to use." },
      { q: "How long should a jingle be?", a: "Short. A few seconds for a podcast or a station ID, 15 to 30 seconds for a radio spot." },
      { q: "Can I get it without vocals?", a: "Yes. Leave the lyrics empty and you get music for under a voice-over." },
      { q: "Which file should I send to a radio station?", a: "WAV. It's the full quality file. MP3 is fine for videos and phones." },
    ],
  },

  {
    slug: "theme-song-generator",
    link: "Theme song generator",
    title: "Free AI Theme Song Generator – For You or Your Character",
    description: "Every hero needs a theme song. Type a name and get one for yourself, your stream or your D&D character. Free AI theme song generator, no sign up.",
    h1: "Free AI Theme Song Generator",
    lede: "Every hero needs a theme song. Get one for yourself, your stream, your cat or your D&D character, free and with no account.",
    promises: FREE,
    fill: {
      title: "Who's the hero?",
      button: "Write the theme song",
      blanks: [
        { id: "name", label: "Name", hint: "Captain Biscuit", must: true },
        { id: "known", label: "Known for", hint: "never giving up" },
        { id: "place", label: "Where they're from", hint: "the wrong side of the river" },
      ],
      sets: [
        {
          style: "Epic cinematic theme song, powerful choir, heroic male vocals, soaring strings, thundering drums",
          lyrics:
            "[Verse]\nOut of {place} there came a name\nNothing since has been the same\nKnown to all for {known}\nStanding tall when the winds have blown\n\n[Chorus]\n{name}! {name}!\nHear the thunder, light the flame\n{name}! {name}!\nEverybody knows the name",
        },
        {
          style: "80s TV theme song, cheerful male vocals, bright synths, electric guitar, upbeat drums",
          lyrics:
            "[Verse]\nEvery morning on the same old street\n{name} gets up and lands on two feet\nStraight out of {place} with a plan and a grin\nFamous for {known}, let the show begin\n\n[Chorus]\nHere comes {name}, here comes trouble\nIf there's one problem, now there's double\nHere comes {name}, don't touch that dial\nStick around, stay a while",
        },
        {
          style: "Dark villain theme, deep male vocals, menacing choir, low brass, slow heavy drums",
          lyrics:
            "[Verse]\nLock the windows, dim the light\n{name} is coming out tonight\nBack from {place}, dressed in black\nKnown for {known}, and there's no way back\n\n[Chorus]\n{name}, {name}, whisper it low\n{name}, {name}, nowhere to go",
        },
      ],
    },
    looks: {
      title: "Pick the entrance",
      list: [
        { name: "Epic hero", text: "Choir, strings and drums the size of a house.", style: "Epic cinematic theme song, powerful choir, heroic male vocals, soaring strings, thundering drums" },
        { name: "80s TV show", text: "Synths, a guitar and a freeze-frame smile.", style: "80s TV theme song, cheerful male vocals, bright synths, electric guitar, upbeat drums" },
        { name: "Villain", text: "Low brass and a choir that knows something.", style: "Dark villain theme, deep male vocals, menacing choir, low brass, slow heavy drums" },
        { name: "Cartoon", text: "Fast, silly and stuck in your head.", style: "Cartoon theme song, energetic group vocals, fast ska beat, trumpets, funny" },
        { name: "Tavern song", text: "For bards, dwarves and Friday nights.", style: "Medieval tavern song, rowdy male group vocals, lute, fiddle, foot stomps, drinking song" },
        { name: "Anime opening", text: "Fast guitars and a chorus at full speed.", style: "Anime opening, powerful female vocals, fast rock guitars, driving drums, strings, uplifting" },
      ],
    },
    how: {
      title: "How to make a theme song",
      steps: [
        { title: "Name the hero", text: "Add what they're known for and where they come from. The lyrics are written for you." },
        { title: "Pick the entrance", text: "Should people cheer, laugh or run? Tap the style that fits." },
        { title: "Make it", text: "30 seconds to a minute is right for an intro. Make three and use the most over the top one." },
      ],
    },
    tips: {
      title: "Ideas to steal",
      list: [
        { title: "Your D&D party", text: "One verse for each character, and a chorus with the party's name. Play it when they win." },
        { title: "Your stream", text: "Your channel name in the chorus, for the starting screen." },
        { title: "Someone's first day", text: "A theme song for the new colleague is better than a mug." },
        { title: "Your pet", text: "Nobody has ever been as heroic as a cat on a curtain rail." },
      ],
    },
    faq: [
      { q: "Is the theme song generator free?", a: "Yes. No account, no credits and no limit. Make one for everyone you know." },
      { q: "Can I make a theme song for my D&D character?", a: "Yes, that's a favourite use. Put in the name, what they're known for and where they're from, then pick epic, villain or tavern." },
      { q: "Does it write the lyrics?", a: "Yes, a first version from your three answers. Press the button again for other words, and change what you like." },
      { q: "Can I use it on Twitch or YouTube?", a: "Yes, you can use what you make in your streams and videos. Check the platform's own rules on AI-made music." },
      { q: "Can I make it without singing?", a: "Yes. Leave the lyrics empty for an instrumental theme." },
      { q: "How long should a theme song be?", a: "30 seconds to a minute for an intro. You can go up to 3 minutes." },
    ],
  },
];

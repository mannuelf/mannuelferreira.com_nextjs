// Optional `links` adds more links under the main one. Add a project by adding one entry here; drop its hero image in public/assets/projects/.
export const projects = [
  {
    title: "Machine — React drum machine",
    blurb:
      "A browser drum machine built with React and Vite. Sixteen colourful pads, each mapped to a key on your keyboard, so you can tap out a beat without touching a mouse.",
    image: "/assets/projects/react-drum-machine.webp",
    url: "https://react-drum-machine.netlify.app/",
  },
  {
    title: "Zozaa",
    blurb:
      "A South African grocery price comparison site. Zozaa helps you find the best grocery deals in your area, build a shopping list and compare what it costs across stores.",
    image: "/assets/projects/zozaa.webp",
    url: "https://zozaa.co.za/",
  },
  {
    title: "Patch Shelf",
    blurb:
      "Synthesizer patch sheets drawn as your synth's own panel. Save your settings and recall them by hand, or over MIDI or SysEx on supported synths.\n\nFree to start.",
    image: "/assets/projects/patchshelf.webp",
    url: "https://patchshelf.com/",
  },
  {
    title: "Scrobbles",
    blurb:
      "A live view of what I am listening to, pulled from Last.fm. See my top genres and tags, recent tracks with album art, and my top artists and albums.\n\nEach track links out to the streaming services it is on.",
    image: "/assets/projects/scrobbles.webp",
    url: "https://mannuelferreira.com/scrobbles",
    links: [
      {
        label: "lastfm-nodejs-client on npm",
        url: "https://www.npmjs.com/package/lastfm-nodejs-client",
      },
    ],
  },
];

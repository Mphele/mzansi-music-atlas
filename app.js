const TEST_STORAGE_KEY = "mzansi-atlas-structure-test-v1";

const tasks = [
  {
    title: "Choose where the story begins",
    prompt:
      "Starting from the network, open the point that feels like the intended beginning. What made you choose it, and does it feel like a useful starting point?",
  },
  {
    title: "Separate the song from the video",
    prompt:
      "From the original “Amantombazane” entry, find its official music video record. What tells you that the song and video are related but separate records?",
  },
  {
    title: "Trace the route to Caracara",
    prompt:
      "Return to the network and follow the route from the original “Amantombazane” to “Caracara.” Which two points sit between those songs?",
  },
  {
    title: "Judge an uncertain relationship",
    prompt:
      "Find DJ Doowap. Does the Atlas present her as a confirmed official Boyz N Bucks member? Explain what made the status clear or unclear.",
  },
  {
    title: "Try to improve the record",
    prompt:
      "Open any entry, find a missing or uncertain credit, and use “Suggest a source.” Was it clear what you were contributing and what would happen next?",
  },
];

const entries = {
  "boyz-n-bucks": {
    name: "Boyz N Bucks",
    type: "Collective context",
    byline: "A creative circle at the centre of the opening Atlas route",
    state: ["Building the record", "Membership and association are kept separate"],
    facts: [
      ["Entry type", "Collective"],
      ["Atlas role", "Opening scene"],
      ["Research depth", "Seed entry"],
    ],
    overview:
      "This entry gathers the people, works and visual culture associated with Boyz N Bucks without flattening every appearance, friendship or later touring relationship into formal membership.",
    interpretation:
      "The original “Amantombazane” is a useful opening artifact because its two credited artists and its video place the wider creative circle in view.",
    credits: [
      { label: "Core membership", value: "To be established source by source", status: "unknown" },
      { label: "Associated figures", value: "Recorded separately from confirmed members", status: "confirmed" },
      { label: "Opening artifact", value: "Original “Amantombazane”", status: "confirmed" },
    ],
    sources: [
      {
        label: "Contemporary profiles and interviews",
        note: "A source set still needs to establish membership, dates and how the collective described itself.",
        type: "Research required",
      },
    ],
    connections: [
      ["riky-rick", "Riky Rick", "artist relationship"],
      ["okmalumkoolkat", "Okmalumkoolkat", "artist relationship"],
      ["amantombazane", "Amantombazane", "opening artifact"],
      ["stilo-magolide", "Stilo Magolide", "association under review"],
      ["dj-doowap", "DJ Doowap", "later touring association — not confirmed membership"],
    ],
  },
  "riky-rick": {
    name: "Riky Rick",
    type: "Person",
    byline: "Artist and central figure in the opening route",
    state: ["Partial record", "Opening relationships are mapped; full career research is later"],
    facts: [
      ["Entry type", "Person"],
      ["Role", "Artist"],
      ["Opening work", "Amantombazane"],
    ],
    overview:
      "Riky Rick anchors the first route through a breakout-era collaboration, its wider visual circle and the remix that reaches beyond the opening scene.",
    interpretation:
      "“Amantombazane” is treated as a breakout-era starting point for this Atlas route, not necessarily as his first release.",
    credits: [
      { label: "Primary role", value: "Artist", status: "confirmed" },
      { label: "Opening collaboration", value: "Okmalumkoolkat on “Amantombazane”", status: "confirmed" },
      { label: "Full discography", value: "Outside this first usability slice", status: "unknown" },
    ],
    sources: [
      {
        label: "The Guardian — New music from South Africa",
        url: "https://www.theguardian.com/music/musicblog/2013/dec/20/riky-rick-feat-okmalumkoolkat-amantombazane-new-music-from-south-africa",
        note: "Contemporary December 2013 coverage of Riky Rick, Okmalumkoolkat and “Amantombazane.”",
        type: "Contemporary press",
      },
    ],
    connections: [
      ["boyz-n-bucks", "Boyz N Bucks", "collective context"],
      ["okmalumkoolkat", "Okmalumkoolkat", "collaborator"],
      ["amantombazane", "Amantombazane", "primary artist"],
      ["amantombazane-remix", "Amantombazane remix", "related work"],
    ],
  },
  okmalumkoolkat: {
    name: "Okmalumkoolkat",
    type: "Person",
    byline: "Artist and “Amantombazane” collaborator",
    state: ["Partial record", "Only the opening route is represented"],
    facts: [
      ["Entry type", "Person"],
      ["Role", "Artist"],
      ["Opening work", "Amantombazane"],
    ],
    overview:
      "Okmalumkoolkat is the second credited artist on the original song and one of the strongest connective figures in the wider scene.",
    interpretation:
      "The official upload describes the chorus as something he had chanted during studio sessions since 2010. The Atlas records that as a direct-source claim, without pretending it answers every question about the song’s creation.",
    credits: [
      { label: "Primary role", value: "Featured artist", status: "confirmed" },
      { label: "Opening collaboration", value: "Riky Rick on “Amantombazane”", status: "confirmed" },
      { label: "Wider collective status", value: "To be sourced claim by claim", status: "unknown" },
    ],
    sources: [
      {
        label: "Official “Amantombazane” video upload",
        url: "https://www.youtube.com/watch?v=9r3-uTy4zBE",
        note: "The description contains a first-party account of the chorus history.",
        type: "Direct source",
      },
      {
        label: "The Guardian — New music from South Africa",
        url: "https://www.theguardian.com/music/musicblog/2013/dec/20/riky-rick-feat-okmalumkoolkat-amantombazane-new-music-from-south-africa",
        note: "Contemporary coverage of the collaboration.",
        type: "Contemporary press",
      },
    ],
    connections: [
      ["boyz-n-bucks", "Boyz N Bucks", "collective context"],
      ["riky-rick", "Riky Rick", "collaborator"],
      ["amantombazane", "Amantombazane", "featured artist"],
    ],
  },
  amantombazane: {
    name: "Amantombazane",
    type: "Song record",
    byline: "Riky Rick featuring Okmalumkoolkat · 2013",
    state: ["Seed entry", "Core identity established; production metadata incomplete"],
    facts: [
      ["Entry type", "Song"],
      ["Release year", "2013"],
      ["Artists", "Riky Rick, Okmalumkoolkat"],
      ["Atlas role", "Suggested start"],
    ],
    overview:
      "The original “Amantombazane” is the opening Atlas entry: a breakout-era collaboration that connects two artists, a memorable chorus history and the wider Boyz N Bucks visual circle.",
    interpretation:
      "The song is a nexus, not because every surrounding relationship is already proven, but because it gives the first research dossier a bounded work from which people, credits, images and later collaborations can grow.",
    credits: [
      { label: "Primary artist", value: "Riky Rick", status: "confirmed" },
      { label: "Featured artist", value: "Okmalumkoolkat", status: "confirmed" },
      { label: "Release year", value: "2013", status: "confirmed" },
      { label: "Producer", value: "Not yet established in this test record", status: "unknown" },
      { label: "Songwriters", value: "Full credit list still required", status: "unknown" },
      { label: "Label / distributor", value: "Still to be sourced", status: "unknown" },
    ],
    sources: [
      {
        label: "The Guardian — New music from South Africa",
        url: "https://www.theguardian.com/music/musicblog/2013/dec/20/riky-rick-feat-okmalumkoolkat-amantombazane-new-music-from-south-africa",
        note: "Contemporary coverage published in December 2013, useful for dating and reception context.",
        type: "Contemporary press",
      },
      {
        label: "Official music video upload",
        url: "https://www.youtube.com/watch?v=9r3-uTy4zBE",
        note: "A direct source for the official title, credited artists and the uploader’s account of the chorus history.",
        type: "Direct source",
      },
    ],
    connections: [
      ["amantombazane-video", "Official music video", "linked visual record"],
      ["amantombazane-remix", "Amantombazane remix", "later version"],
      ["riky-rick", "Riky Rick", "primary artist"],
      ["okmalumkoolkat", "Okmalumkoolkat", "featured artist"],
      ["boyz-n-bucks", "Boyz N Bucks", "visual and scene context"],
    ],
  },
  "amantombazane-video": {
    name: "Amantombazane",
    type: "Video record",
    byline: "Official music video linked to the 2013 song",
    state: ["Visual record", "Official upload found; full production credits incomplete"],
    facts: [
      ["Entry type", "Music video"],
      ["Linked work", "Amantombazane song"],
      ["Format", "Black-and-white video"],
      ["Cast status", "Partially identified"],
    ],
    overview:
      "The video is stored separately from the song so that its director, production crew, locations, styling and on-screen cast can be researched without confusing those credits with the audio recording.",
    interpretation:
      "The video functions as a visual coming-out point for the wider creative circle. Candidate appearances stay labelled as candidate appearances until a reliable source or first-person confirmation supports them.",
    credits: [
      { label: "Credited artists", value: "Riky Rick, Okmalumkoolkat", status: "confirmed" },
      { label: "Director", value: "Not yet established", status: "unknown" },
      { label: "Production company", value: "Not yet established", status: "unknown" },
      { label: "Stilo Magolide appearance", value: "Visually identified — source still required", status: "candidate" },
      { label: "Mkay Frash appearance", value: "Visually identified — source still required", status: "candidate" },
      { label: "uSanele appearance", value: "Visually identified — source still required", status: "candidate" },
    ],
    sources: [
      {
        label: "Official music video upload",
        url: "https://www.youtube.com/watch?v=9r3-uTy4zBE",
        note: "Primary visual artifact and direct-source description. The upload does not currently establish every production or cast credit in this test record.",
        type: "Primary artifact",
      },
      {
        label: "OkayAfrica — Amantombazane video post",
        url: "https://www.okayafrica.com/riky-rick-x-okmalumkoolkat-amantombazane/296175",
        note: "Contemporary cultural coverage that can be checked against individual cast claims.",
        type: "Contemporary press",
      },
    ],
    connections: [
      ["amantombazane", "Amantombazane song", "linked audio record"],
      ["boyz-n-bucks", "Boyz N Bucks", "visual context"],
      ["stilo-magolide", "Stilo Magolide", "candidate appearance"],
      ["usanele", "uSanele", "candidate appearance"],
      ["mkay-frash", "Mkay Frash", "candidate appearance"],
    ],
  },
  "amantombazane-remix": {
    name: "Amantombazane remix",
    type: "Song record",
    byline: "The route-expanding version of “Amantombazane”",
    state: ["Bridge record", "Relationship is clear; full credits still need sourcing"],
    facts: [
      ["Entry type", "Remix"],
      ["Source work", "Amantombazane"],
      ["Atlas role", "Bridge to Kid X"],
    ],
    overview:
      "The remix widens the cast and provides the first evidence-led bridge from the Boyz N Bucks opening route to Kid X and then “Caracara.”",
    interpretation:
      "The Atlas shows every step in that route rather than drawing a misleading direct relationship between Boyz N Bucks and “Caracara.”",
    credits: [
      { label: "Relationship", value: "Remix of “Amantombazane”", status: "confirmed" },
      { label: "Kid X", value: "Featured participant — source record required", status: "candidate" },
      { label: "Full artist list", value: "Still to be established", status: "unknown" },
      { label: "Producer", value: "Still to be established", status: "unknown" },
    ],
    sources: [
      {
        label: "Release and performance credits",
        note: "The complete remix record is a priority research task after the structure test.",
        type: "Research required",
      },
    ],
    connections: [
      ["amantombazane", "Original Amantombazane", "source work"],
      ["kid-x", "Kid X", "featured artist and bridge"],
      ["boyz-n-bucks", "Boyz N Bucks", "opening context"],
    ],
  },
  "kid-x": {
    name: "Kid X",
    type: "Person",
    byline: "Artist connecting the remix to “Caracara”",
    state: ["Bridge entry", "Enough context for the first route; deeper profile later"],
    facts: [
      ["Entry type", "Person"],
      ["Role", "Bridge artist"],
      ["Scenes connected", "Remix and Cashtime"],
    ],
    overview:
      "Kid X makes the cross-scene route legible. Participation in the remix leads to “Caracara,” where the Cashtime Life context becomes the next satellite.",
    interpretation:
      "The connection is work-to-person-to-work: “Amantombazane” remix, Kid X, then “Caracara.” It is not a direct collective relationship.",
    credits: [
      { label: "Primary role", value: "Artist", status: "confirmed" },
      { label: "Opening connection", value: "Amantombazane remix", status: "candidate" },
      { label: "Satellite connection", value: "Caracara and Cashtime Life", status: "confirmed" },
    ],
    sources: [
      {
        label: "Credits for the Amantombazane remix",
        note: "Required to support the first leg of this bridge at field level.",
        type: "Research required",
      },
      {
        label: "Official Caracara release credits",
        note: "Required to support the second leg and record complete metadata.",
        type: "Research required",
      },
    ],
    connections: [
      ["amantombazane-remix", "Amantombazane remix", "participant"],
      ["caracara", "Caracara", "featured artist"],
      ["cashtime-life", "Cashtime Life", "scene context"],
    ],
  },
  caracara: {
    name: "Caracara",
    type: "Song record",
    byline: "K.O featuring Kid X · Cashtime satellite",
    state: ["Boundary entry", "Enough detail to show the larger era; full dossier later"],
    facts: [
      ["Entry type", "Song"],
      ["Primary artist", "K.O"],
      ["Featured artist", "Kid X"],
      ["Scene context", "Cashtime Life"],
    ],
    overview:
      "“Caracara” opens the second scene in the first Atlas slice. It demonstrates the larger 2013–2017 vision without requiring a complete Cashtime history before the product can be tested.",
    interpretation:
      "Its connection to the Boyz N Bucks opening is explicitly routed through Kid X, preserving the difference between collaboration, scene adjacency and collective identity.",
    credits: [
      { label: "Primary artist", value: "K.O", status: "confirmed" },
      { label: "Featured artist", value: "Kid X", status: "confirmed" },
      { label: "Producer", value: "To be established from release credits", status: "unknown" },
      { label: "Release date", value: "To be established from release credits", status: "unknown" },
    ],
    sources: [
      {
        label: "Official release and video credits",
        note: "To be collected during the Caracara dossier. This usability build does not claim a complete metadata record.",
        type: "Research required",
      },
    ],
    connections: [
      ["kid-x", "Kid X", "featured artist and route bridge"],
      ["ko", "K.O", "primary artist"],
      ["cashtime-life", "Cashtime Life", "scene context"],
    ],
  },
  ko: {
    name: "K.O",
    type: "Person",
    byline: "Artist entering the first Atlas slice through “Caracara”",
    state: ["Boundary entry", "Profile intentionally limited to the first route"],
    facts: [
      ["Entry type", "Person"],
      ["Role", "Artist"],
      ["Opening work", "Caracara"],
    ],
    overview:
      "K.O becomes visible through the “Caracara” satellite. A deeper profile can later grow from sourced works, people and Cashtime Life relationships.",
    interpretation:
      "The first release needs enough context to explain “Caracara” and Cashtime Life clearly; it does not need a complete career history.",
    credits: [
      { label: "Primary role", value: "Artist", status: "confirmed" },
      { label: "Opening work", value: "Caracara", status: "confirmed" },
      { label: "Scene context", value: "Cashtime Life", status: "confirmed" },
    ],
    sources: [
      {
        label: "Artist and release profiles",
        note: "A source set will be added when the Caracara satellite becomes a full dossier.",
        type: "Research required",
      },
    ],
    connections: [
      ["caracara", "Caracara", "primary artist"],
      ["kid-x", "Kid X", "collaborator"],
      ["cashtime-life", "Cashtime Life", "scene context"],
    ],
  },
  "cashtime-life": {
    name: "Cashtime Life",
    type: "Collective or label context",
    byline: "The first boundary node beyond the Boyz N Bucks opening",
    state: ["Boundary node", "Visible, but not yet a deep research dossier"],
    facts: [
      ["Entry type", "Collective / label"],
      ["Opening work", "Caracara"],
      ["Research depth", "Boundary"],
    ],
    overview:
      "Cashtime Life is the first deliberate boundary node: enough information to show the wider era and support “Caracara,” without allowing the first research graph to expand forever.",
    interpretation:
      "A future dossier can deepen the organisation, roster, releases and chronology. This slice only proves that the Atlas can open a second scene without losing the route back.",
    credits: [
      { label: "Key figures", value: "To be established from sources", status: "unknown" },
      { label: "Opening connection", value: "Caracara", status: "confirmed" },
      { label: "Research status", value: "Boundary node", status: "confirmed" },
    ],
    sources: [
      {
        label: "Cashtime Life profiles and first-person accounts",
        note: "Required for a later full dossier.",
        type: "Research required",
      },
    ],
    connections: [
      ["caracara", "Caracara", "opening work"],
      ["ko", "K.O", "artist context"],
      ["kid-x", "Kid X", "artist context"],
    ],
  },
  "stilo-magolide": {
    name: "Stilo Magolide",
    type: "Person",
    byline: "Boyz N Bucks-associated figure and candidate video cast",
    state: ["Relationship under review", "Association and formal membership are not treated as identical"],
    facts: [
      ["Entry type", "Person"],
      ["Role", "Artist / cultural figure"],
      ["Video status", "Candidate appearance"],
    ],
    overview:
      "Stilo Magolide is included because the opening route is cultural as well as musical. His exact relationship and the video appearance still need claim-level evidence.",
    interpretation:
      "The Atlas can show a meaningful association while keeping the formal status open. That distinction is part of the product, not a weakness to hide.",
    credits: [
      { label: "Boyz N Bucks relationship", value: "Associated figure — exact status to source", status: "candidate" },
      { label: "Amantombazane video", value: "Candidate appearance", status: "candidate" },
      { label: "Wider role", value: "Party and street-culture context to research", status: "unknown" },
    ],
    sources: [
      {
        label: "First-person or contemporary source",
        note: "Required to establish the relationship precisely.",
        type: "Research required",
      },
    ],
    connections: [
      ["boyz-n-bucks", "Boyz N Bucks", "association under research"],
      ["amantombazane-video", "Amantombazane video", "candidate appearance"],
    ],
  },
  usanele: {
    name: "uSanele",
    type: "Person",
    byline: "Candidate “Amantombazane” video cast",
    state: ["Candidate identification", "Visible lead, not yet a confirmed credit"],
    facts: [
      ["Entry type", "Person"],
      ["Atlas role", "Visual context"],
      ["Evidence state", "Source needed"],
    ],
    overview:
      "uSanele appears here as a candidate visual identification supplied during seed research. The Atlas does not convert that identification into a confirmed production credit.",
    interpretation:
      "Visual recognition can create a research lead. Confirmation should come from a reliable publication, formal credits or a first-person source.",
    credits: [
      { label: "Amantombazane video", value: "Candidate appearance", status: "candidate" },
      { label: "Timestamp / frame note", value: "Still to be recorded", status: "unknown" },
    ],
    sources: [
      { label: "Official music video", url: "https://www.youtube.com/watch?v=9r3-uTy4zBE", note: "Primary artifact used for the visual lead.", type: "Primary artifact" },
    ],
    connections: [
      ["amantombazane-video", "Amantombazane video", "candidate appearance"],
      ["boyz-n-bucks", "Boyz N Bucks", "context under research"],
    ],
  },
  "mkay-frash": {
    name: "Mkay Frash",
    type: "Person",
    byline: "Candidate “Amantombazane” video cast",
    state: ["Candidate identification", "Visible lead, not yet a confirmed credit"],
    facts: [
      ["Entry type", "Person"],
      ["Atlas role", "Visual context"],
      ["Evidence state", "Source needed"],
    ],
    overview:
      "Mkay Frash appears here as a candidate visual identification supplied during seed research. The exact credit and relationship remain open research fields.",
    interpretation:
      "The entry exists so the lead is not lost, while its status makes clear that the Atlas is not presenting recognition alone as proof.",
    credits: [
      { label: "Amantombazane video", value: "Candidate appearance", status: "candidate" },
      { label: "Timestamp / frame note", value: "Still to be recorded", status: "unknown" },
    ],
    sources: [
      { label: "Official music video", url: "https://www.youtube.com/watch?v=9r3-uTy4zBE", note: "Primary artifact used for the visual lead.", type: "Primary artifact" },
    ],
    connections: [
      ["amantombazane-video", "Amantombazane video", "candidate appearance"],
      ["boyz-n-bucks", "Boyz N Bucks", "context under research"],
    ],
  },
  "dj-doowap": {
    name: "DJ Doowap",
    type: "Person",
    byline: "Later touring association with Riky Rick and Boyz N Bucks",
    state: ["Association documented", "Official collective membership is not claimed"],
    facts: [
      ["Entry type", "Person"],
      ["Relationship", "Touring association"],
      ["Starting point", "2014, by first-person account"],
    ],
    overview:
      "DJ Doowap is included because she was repeatedly present around the wider circle. The entry deliberately distinguishes that meaningful proximity from confirmed official membership.",
    interpretation:
      "Her later first-person account places her touring with Riky Rick and Boyz N Bucks from 2014. It does not, by itself, confirm official 2013 collective membership.",
    credits: [
      { label: "Touring relationship", value: "With Riky Rick and Boyz N Bucks from 2014", status: "confirmed" },
      { label: "Official membership", value: "Not established", status: "unknown" },
      { label: "Amantombazane video appearance", value: "Not claimed in this test record", status: "unknown" },
    ],
    sources: [
      {
        label: "First-person account",
        note: "The exact article or interview URL still needs to be attached to this seed claim before publication as a research record.",
        type: "Source link required",
      },
    ],
    connections: [
      ["boyz-n-bucks", "Boyz N Bucks", "later touring association"],
      ["riky-rick", "Riky Rick", "later touring association"],
    ],
  },
};

const networkContexts = {
  "boyz-n-bucks": "Era network / Boyz N Bucks collective context",
  "riky-rick": "Boyz N Bucks / Riky Rick / artist relationship",
  okmalumkoolkat: "Boyz N Bucks / Okmalumkoolkat / artist relationship",
  amantombazane: "Boyz N Bucks / Riky Rick and Okmalumkoolkat / original song",
  "amantombazane-video": "Amantombazane / linked official music video",
  "amantombazane-remix": "Original Amantombazane / remix / expanded artist route",
  "kid-x": "Amantombazane remix / Kid X / bridge to Caracara",
  caracara: "Kid X / Caracara / Cashtime Life satellite",
  ko: "Caracara / K.O / primary artist",
  "cashtime-life": "Caracara / Cashtime Life / scene context",
  "stilo-magolide": "Boyz N Bucks context / candidate video appearance",
  usanele: "Boyz N Bucks context / candidate video appearance",
  "mkay-frash": "Boyz N Bucks context / candidate video appearance",
  "dj-doowap": "Boyz N Bucks / later touring association beginning in 2014",
};

const state = {
  currentTask: 0,
  responses: Array(tasks.length).fill(""),
  contributions: [],
  currentEntry: null,
  lastNetworkEntry: null,
  networkScrollTop: 0,
  startedAt: null,
};

const elements = {
  intro: document.querySelector("#intro-screen"),
  test: document.querySelector("#test-screen"),
  results: document.querySelector("#results-screen"),
  taskRail: document.querySelector("#task-rail"),
  taskList: document.querySelector("#task-list"),
  taskNumber: document.querySelector("#task-number"),
  taskTitle: document.querySelector("#task-title"),
  taskPrompt: document.querySelector("#task-prompt"),
  taskResponse: document.querySelector("#task-response"),
  progressLabel: document.querySelector("#progress-label"),
  progressBar: document.querySelector("#progress-bar"),
  network: document.querySelector("#network-screen"),
  entry: document.querySelector("#entry-screen"),
  entryVideo: document.querySelector("#entry-video"),
  entryVideoPlayer: document.querySelector("#entry-video-player"),
  entryVideoTemplate: document.querySelector("#amantombazane-player-template"),
  networkRoute: document.querySelector("#network-route"),
  contributionDialog: document.querySelector("#contribution-dialog"),
  toast: document.querySelector("#toast"),
};

function loadSavedState() {
  try {
    const saved = JSON.parse(localStorage.getItem(TEST_STORAGE_KEY));
    if (!saved) return;
    state.responses = Array.isArray(saved.responses)
      ? tasks.map((_, index) => saved.responses[index] || "")
      : state.responses;
    state.contributions = Array.isArray(saved.contributions) ? saved.contributions : [];
    state.startedAt = saved.startedAt || null;
  } catch {
    localStorage.removeItem(TEST_STORAGE_KEY);
  }
}

function saveState() {
  localStorage.setItem(
    TEST_STORAGE_KEY,
    JSON.stringify({
      responses: state.responses,
      contributions: state.contributions,
      startedAt: state.startedAt,
    }),
  );
}

function showScreen(name) {
  elements.intro.hidden = name !== "intro";
  elements.test.hidden = name !== "test";
  elements.results.hidden = name !== "results";
  syncEntryVideo();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function renderTaskNavigation() {
  elements.taskList.replaceChildren();
  tasks.forEach((task, index) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = String(index + 1).padStart(2, "0");
    button.title = task.title;
    button.dataset.taskIndex = String(index);
    if (index === state.currentTask) button.setAttribute("aria-current", "step");
    if (state.responses[index].trim()) button.classList.add("has-response");
    item.append(button);
    elements.taskList.append(item);
  });
}

function persistCurrentTask() {
  state.responses[state.currentTask] = elements.taskResponse.value.trim();
  saveState();
}

function renderTask(index, shouldPersist = true) {
  if (shouldPersist) persistCurrentTask();
  state.currentTask = Math.max(0, Math.min(index, tasks.length - 1));
  const task = tasks[state.currentTask];
  elements.taskNumber.textContent = `TASK ${String(state.currentTask + 1).padStart(2, "0")}`;
  elements.taskTitle.textContent = task.title;
  elements.taskPrompt.textContent = task.prompt;
  elements.taskResponse.value = state.responses[state.currentTask];
  elements.progressLabel.textContent = `Task ${state.currentTask + 1} of ${tasks.length}`;
  elements.progressBar.style.width = `${((state.currentTask + 1) / tasks.length) * 100}%`;

  const previous = document.querySelector('[data-action="previous-task"]');
  const next = document.querySelector('[data-action="next-task"]');
  previous.disabled = state.currentTask === 0;
  next.textContent = state.currentTask === tasks.length - 1 ? "Save & finish" : "Save & next";
  renderTaskNavigation();
}

function makeInitials(name) {
  return name
    .replace(/[“”'.-]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function renderFacts(facts) {
  const list = document.querySelector("#fact-list");
  list.replaceChildren();
  facts.forEach(([label, value]) => {
    const row = document.createElement("div");
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = label;
    description.textContent = value;
    row.append(term, description);
    list.append(row);
  });
}

function makeConnectionButton([id, name, relation], className) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.dataset.openEntry = id;
  const title = document.createElement("strong");
  const detail = document.createElement("span");
  title.textContent = name;
  detail.textContent = relation;
  button.append(title, detail);
  return button;
}

function renderCredits(entryId, credits) {
  const container = document.querySelector("#credit-list");
  container.replaceChildren();
  credits.forEach((credit) => {
    const row = document.createElement("div");
    row.className = "credit-row";
    const label = document.createElement("span");
    label.textContent = credit.label;
    const value = document.createElement("div");
    value.className = "credit-value";
    const strong = document.createElement("strong");
    strong.textContent = credit.value;
    const status = document.createElement("small");
    status.className = `state-${credit.status}`;
    status.textContent =
      credit.status === "confirmed"
        ? "Established for this test"
        : credit.status === "candidate"
          ? "Candidate — evidence needed"
          : "Open research field";
    value.append(strong, status);
    row.append(label, value);

    if (credit.status !== "confirmed") {
      const action = document.createElement("button");
      action.type = "button";
      action.textContent = "Suggest a source";
      action.dataset.contribute = JSON.stringify({ entryId, field: credit.label, current: credit.value });
      row.append(action);
    }
    container.append(row);
  });
}

function renderSources(sources) {
  const container = document.querySelector("#source-list");
  container.replaceChildren();
  sources.forEach((source) => {
    const item = document.createElement("article");
    item.className = "source-item";
    const heading = document.createElement("div");
    const label = source.url ? document.createElement("a") : document.createElement("strong");
    label.textContent = source.label;
    if (source.url) {
      label.href = source.url;
      label.target = "_blank";
      label.rel = "noreferrer";
    }
    const badge = document.createElement("div");
    badge.className = "source-badge";
    badge.textContent = source.type;
    heading.append(label, badge);
    const note = document.createElement("p");
    note.textContent = source.note;
    item.append(heading, note);
    container.append(item);
  });
}

function renderEntry(entryId) {
  const entry = entries[entryId];
  if (!entry) return;
  state.currentEntry = entryId;

  document.querySelector("#entry-type").textContent = entry.type;
  document.querySelector("#entry-title").textContent = entry.name;
  document.querySelector("#entry-byline").textContent = entry.byline;
  document.querySelector("#network-context").textContent = networkContexts[entryId] || "Atlas network";
  document.querySelector("#entry-monogram").textContent = makeInitials(entry.name);
  document.querySelector("#overview-copy").textContent = entry.overview;
  document.querySelector("#interpretation-copy").textContent = entry.interpretation;

  const evidenceState = document.querySelector("#entry-state");
  evidenceState.replaceChildren();
  const stateTitle = document.createElement("strong");
  const stateNote = document.createElement("span");
  stateTitle.textContent = entry.state[0];
  stateNote.textContent = entry.state[1];
  evidenceState.append(stateTitle, stateNote);

  renderFacts(entry.facts);
  renderCredits(entryId, entry.credits);
  renderSources(entry.sources);

  const overviewConnections = document.querySelector("#overview-connections");
  const connectionList = document.querySelector("#connection-list");
  overviewConnections.replaceChildren();
  connectionList.replaceChildren();
  entry.connections.forEach((connection) => {
    overviewConnections.append(makeConnectionButton(connection, "connection-card"));
    connectionList.append(makeConnectionButton(connection, "connection-row"));
  });

  const recordSwitch = document.querySelector("#record-switch");
  const hasLinkedRecords = entryId === "amantombazane" || entryId === "amantombazane-video";
  recordSwitch.hidden = !hasLinkedRecords;
  recordSwitch.querySelectorAll("[data-record]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.record === entryId));
  });

  setEntryTab("overview");
}

function syncEntryVideo() {
  const visible = state.currentEntry === "amantombazane-video" &&
    !elements.test.hidden && !elements.entry.hidden;
  elements.entryVideo.hidden = !visible;
  if (!visible) {
    elements.entryVideoPlayer.replaceChildren();
  } else if (!elements.entryVideoPlayer.firstElementChild) {
    elements.entryVideoPlayer.append(elements.entryVideoTemplate.content.cloneNode(true));
  }
}

function openEntry(entryId, fromNetwork = false) {
  if (!entries[entryId]) return;
  if (fromNetwork) {
    state.networkScrollTop = elements.network.scrollTop;
    state.lastNetworkEntry = entryId;
  }
  renderEntry(entryId);
  elements.network.hidden = true;
  elements.entry.hidden = false;
  syncEntryVideo();
  elements.entry.scrollTop = 0;
  document.querySelector("#entry-title").focus?.({ preventScroll: true });
}

function backToNetwork() {
  elements.entry.hidden = true;
  elements.network.hidden = false;
  syncEntryVideo();
  requestAnimationFrame(() => {
    elements.network.scrollTop = state.networkScrollTop;
    elements.network.querySelectorAll(".network-node").forEach((node) => node.classList.remove("is-return-target"));
    const target = state.lastNetworkEntry
      ? elements.network.querySelector(`[data-entry="${state.lastNetworkEntry}"]`)
      : null;
    if (target) {
      target.classList.add("is-return-target");
      target.focus({ preventScroll: true });
    }
  });
}

function toggleMapRoute(button) {
  const expanded = button.getAttribute("aria-expanded") !== "true";
  button.setAttribute("aria-expanded", String(expanded));
  button.textContent = expanded ? "Show nearby connections" : "Show the full route";
  elements.networkRoute.dataset.expanded = String(expanded);
  elements.networkRoute.querySelectorAll("[data-full-route]").forEach((stop) => {
    stop.hidden = !expanded;
  });
}

function setEntryTab(tabName) {
  document.querySelectorAll("[data-tab]").forEach((button) => {
    button.setAttribute("aria-selected", String(button.dataset.tab === tabName));
  });
  document.querySelectorAll("[data-panel]").forEach((panel) => {
    panel.hidden = panel.dataset.panel !== tabName;
  });
}

function beginTest() {
  state.startedAt ||= new Date().toISOString();
  saveState();
  elements.network.hidden = false;
  elements.entry.hidden = true;
  showScreen("test");
  renderTask(state.currentTask, false);
  document.querySelector('[data-action="toggle-tasks"]').focus();
}

function finishTest() {
  persistCurrentTask();
  showScreen("results");
  document.querySelector("#results-title").focus?.({ preventScroll: true });
}

function toggleTasks() {
  const collapsed = elements.test.classList.toggle("tasks-collapsed");
  document.querySelectorAll('[data-action="toggle-tasks"]').forEach((button) => {
    button.setAttribute("aria-expanded", String(!collapsed));
  });
}

let toastTimer;
function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => elements.toast.classList.remove("is-visible"), 2600);
}

function openContribution(raw) {
  const context = JSON.parse(raw);
  elements.contributionDialog.dataset.context = raw;
  document.querySelector("#contribution-field").textContent = `${entries[context.entryId].name} — ${context.field}: ${context.current}`;
  document.querySelector("#contribution-note").value = "";
  document.querySelector("#contribution-url").value = "";
  elements.contributionDialog.showModal();
}

function saveContribution() {
  const context = JSON.parse(elements.contributionDialog.dataset.context || "{}");
  const note = document.querySelector("#contribution-note").value.trim();
  const url = document.querySelector("#contribution-url").value.trim();
  if (!note && !url) {
    showToast("Add a note or source link before saving.");
    return;
  }
  state.contributions.push({
    entry: entries[context.entryId]?.name || context.entryId,
    field: context.field,
    suggestion: note || "No replacement wording supplied",
    source: url || "No source link supplied",
  });
  saveState();
  elements.contributionDialog.close();
  showToast("Suggestion saved to this test response.");
}

function collectFinalAnswers() {
  return {
    confidence: document.querySelector('input[name="confidence"]:checked')?.value || "Not answered",
    best: document.querySelector("#best-part").value.trim() || "Not answered",
    confusing: document.querySelector("#confusing-part").value.trim() || "Not answered",
    returnReason: document.querySelector("#return-reason").value.trim() || "Not answered",
  };
}

function buildExportText() {
  const alias = document.querySelector("#tester-alias").value.trim() || "Anonymous tester";
  const familiarity = document.querySelector("#familiarity").value || "Not answered";
  const finalAnswers = collectFinalAnswers();
  const lines = [
    "MZANSI MUSIC ATLAS — STRUCTURE TEST RESPONSE",
    "================================================",
    `Tester: ${alias}`,
    `Scene familiarity: ${familiarity}`,
    `Started: ${state.startedAt || "Not recorded"}`,
    `Exported: ${new Date().toISOString()}`,
    "",
    "TASK RESPONSES",
    "--------------",
  ];

  tasks.forEach((task, index) => {
    lines.push(``, `${index + 1}. ${task.title}`, state.responses[index] || "Not answered");
  });

  lines.push("", "CONTRIBUTION ATTEMPTS", "---------------------");
  if (!state.contributions.length) {
    lines.push("No contribution was saved.");
  } else {
    state.contributions.forEach((item, index) => {
      lines.push(
        "",
        `${index + 1}. ${item.entry} — ${item.field}`,
        `Suggestion: ${item.suggestion}`,
        `Source: ${item.source}`,
      );
    });
  }

  lines.push(
    "",
    "FINAL REFLECTION",
    "----------------",
    `Navigation confidence (1–5): ${finalAnswers.confidence}`,
    "",
    "What made the most sense?",
    finalAnswers.best,
    "",
    "What was confusing, missing or misleading?",
    finalAnswers.confusing,
    "",
    "What would make you return?",
    finalAnswers.returnReason,
  );
  return lines.join("\n");
}

async function copyResults() {
  const text = buildExportText();
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.append(helper);
    helper.select();
    document.execCommand("copy");
    helper.remove();
  }
  document.querySelector("#export-status").textContent = "Copied. You can now paste the response into WhatsApp, email or a message.";
}

function downloadResults() {
  const file = new Blob([buildExportText()], { type: "text/plain;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = "mzansi-atlas-test-response.txt";
  link.click();
  URL.revokeObjectURL(link.href);
  document.querySelector("#export-status").textContent = "Downloaded. Send the text file back to the person who shared the test.";
}

document.addEventListener("click", (event) => {
  const actionElement = event.target.closest("[data-action]");
  const node = event.target.closest("[data-entry]");
  const related = event.target.closest("[data-open-entry]");
  const tab = event.target.closest("[data-tab]");
  const record = event.target.closest("[data-record]");
  const taskButton = event.target.closest("[data-task-index]");
  const contribution = event.target.closest("[data-contribute]");

  if (node) openEntry(node.dataset.entry, true);
  if (related) openEntry(related.dataset.openEntry, false);
  if (tab) setEntryTab(tab.dataset.tab);
  if (record) openEntry(record.dataset.record, false);
  if (taskButton) renderTask(Number(taskButton.dataset.taskIndex));
  if (contribution) openContribution(contribution.dataset.contribute);
  if (!actionElement) return;

  const action = actionElement.dataset.action;
  if (action === "begin-test") beginTest();
  if (action === "toggle-tasks") toggleTasks();
  if (action === "toggle-map-route") toggleMapRoute(actionElement);
  if (action === "back-to-network") backToNetwork();
  if (action === "previous-task") renderTask(state.currentTask - 1);
  if (action === "next-task") {
    persistCurrentTask();
    if (state.currentTask === tasks.length - 1) finishTest();
    else renderTask(state.currentTask + 1);
  }
  if (action === "finish-test") finishTest();
  if (action === "return-to-test") showScreen("test");
  if (action === "save-contribution") saveContribution();
  if (action === "copy-results") copyResults();
  if (action === "download-results") downloadResults();
  if (action === "restart") {
    event.preventDefault();
    showScreen("intro");
  }
});

elements.taskResponse.addEventListener("input", () => {
  state.responses[state.currentTask] = elements.taskResponse.value;
});

window.addEventListener("beforeunload", persistCurrentTask);

loadSavedState();
renderTaskNavigation();

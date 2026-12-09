/* GOLDMINE page — 25 frameworks, each with a visual example.
   Content is verbatim from the source list; every visual is an original
   reconstruction of the framework's own logic. */

const SECTIONS = [
  {
    id: 'copy', title: 'Copywriting', nav: 'Copy', sub: 'making people care',
    items: [
      { n: 1, name: 'Eugene Schwartz',
        steal: 'Match your copy to how much the visitor already knows about their problem',
        say: "Schwartz's 5 levels of awareness",
        demo: 'schwartz' },
      { n: 2, name: 'Joanna Wiebe',
        steal: 'Write copy from the exact words your customers use',
        say: "Joanna Wiebe's conversion copywriting, voice-of-customer",
        demo: 'wiebe' },
      { n: 3, name: 'Joe Sugarman',
        steal: 'Every line exists to get the next line read',
        say: "Sugarman's slippery slide",
        demo: 'sugarman' },
      { n: 4, name: 'Gary Halbert',
        steal: 'Plain, punchy, personal copy that sells',
        say: "Gary Halbert's Boron Letters style",
        demo: 'halbert' },
      { n: 5, name: 'David Ogilvy',
        steal: 'Specific, benefit-first headlines',
        say: "Ogilvy's headline rules",
        demo: 'ogilvy' }
    ]
  },
  {
    id: 'structure', title: 'Page structure', nav: 'Structure', sub: 'what goes where',
    items: [
      { n: 6, name: 'Donald Miller',
        steal: "The customer is the hero and you're the guide; a set section order for websites",
        say: 'StoryBrand SB7 framework and StoryBrand website wireframe',
        demo: 'miller' },
      { n: 7, name: 'Steve Krug',
        steal: 'Nobody reads. They scan, so make everything obvious',
        say: "Steve Krug's Don't Make Me Think",
        demo: 'krug' },
      { n: 8, name: 'Jakob Nielsen',
        steal: 'How eyes move across a page',
        say: "NN/g F-pattern and Nielsen's usability heuristics",
        demo: 'nielsen' },
      { n: 9, name: 'Oli Gardner',
        steal: 'One page, one goal, fewer distractions',
        say: "Oli Gardner's attention ratio",
        demo: 'gardner' },
      { n: 10, name: 'April Dunford',
        steal: "Make it obvious who it's for and why it's better",
        say: "April Dunford's Obviously Awesome positioning",
        demo: 'dunford' }
    ]
  },
  {
    id: 'cro', title: 'Conversion rate optimization', nav: 'CRO', sub: 'CRO',
    items: [
      { n: 11, name: 'Peep Laja',
        steal: 'Find where and why people leave before changing anything',
        say: 'CXL ResearchXL framework',
        demo: 'laja' },
      { n: 12, name: 'Chris Goward',
        steal: 'Score every page on six conversion factors',
        say: "Goward's LIFT model",
        demo: 'goward' },
      { n: 13, name: 'Talia Wolf',
        steal: 'Sell the feeling, not just the features',
        say: "Talia Wolf's emotional targeting",
        demo: 'wolf' },
      { n: 14, name: 'Alex Hormozi',
        steal: 'Make the offer feel like a no-brainer',
        say: "Hormozi's value equation and Grand Slam Offer",
        demo: 'hormozi' },
      { n: 15, name: 'Bryan Eisenberg',
        steal: 'Plan the path for each type of visitor',
        say: "Eisenberg's persuasion architecture",
        demo: 'eisenberg' }
    ]
  },
  {
    id: 'clicks', title: 'Getting the click', nav: 'Psychology', sub: 'persuasion psychology',
    items: [
      { n: 16, name: 'Robert Cialdini',
        steal: 'Social proof, authority, scarcity and more, placed next to every button',
        say: "Cialdini's 7 principles of influence",
        demo: 'cialdini' },
      { n: 17, name: 'BJ Fogg',
        steal: 'A click needs motivation, ease and a prompt at the same moment',
        say: 'Fogg Behavior Model (B=MAP)',
        demo: 'fogg' },
      { n: 18, name: 'Rory Sutherland',
        steal: 'Small psychological reframes that change behaviour',
        say: "Rory Sutherland's Alchemy",
        demo: 'sutherland' },
      { n: 19, name: 'Daniel Kahneman',
        steal: 'Snap judgments and fear of losing out',
        say: "Kahneman's System 1 thinking and loss aversion",
        demo: 'kahneman' },
      { n: 20, name: 'Nir Eyal',
        steal: 'Build habits that bring people back',
        say: "Nir Eyal's Hooked model",
        demo: 'eyal' }
    ]
  },
  {
    id: 'forms', title: 'Questionnaires, forms and quizzes', nav: 'Forms', sub: 'asking better',
    items: [
      { n: 21, name: 'Ryan Levesque',
        steal: 'Ask questions to sort visitors, then show each one the right offer',
        say: "Ryan Levesque's Ask Method quiz funnel",
        demo: 'levesque' },
      { n: 22, name: 'Luke Wroblewski',
        steal: 'Forms people actually finish',
        say: "Luke Wroblewski's Web Form Design",
        demo: 'wroblewski' },
      { n: 23, name: 'Baymard Institute',
        steal: 'Research-backed checkout and form UX',
        say: 'Baymard Institute checkout and form guidelines',
        demo: 'baymard' },
      { n: 24, name: 'Caroline Jarrett',
        steal: 'Ask fewer, better questions',
        say: "Caroline Jarrett's Forms That Work",
        demo: 'jarrett' },
      { n: 25, name: 'Jen Havice',
        steal: 'The right questions to learn what customers really want',
        say: "Jen Havice's customer research questions",
        demo: 'havice' }
    ]
  }
];

/* ---------- visual examples ---------- */
const DEMOS = {
  schwartz: () => `
    <div class="st aware">
      <div class="aware-row"><i class="dot"></i>Unaware</div>
      <div class="aware-row"><i class="dot"></i>Problem aware</div>
      <div class="aware-row on"><i class="dot"></i>Solution aware</div>
      <div class="aware-copy">Copy for <em>this</em> stage:<br>“The 3 things every invoice tool hides”</div>
    </div>`,

  wiebe: () => `
    <div class="st voc">
      <div class="voc-q">“I keep forgetting which client paid”</div>
      <div class="voc-q">“chasing payments is the worst part”</div>
      <div class="voc-out">No more <em>chasing payments</em>.</div>
    </div>`,

  sugarman: () => `
    <div class="st slide">
      <div class="slide-l">Your invoices are late.</div>
      <div class="slide-l">Not because clients are broke…</div>
      <div class="slide-l">…but because nobody reminded them.</div>
      <div class="slide-l">Here's the fix →</div>
    </div>`,

  halbert: () => `
    <div class="st hal">
      <div class="hal-a">Utilise our synergistic platform to optimise cashflow outcomes.</div>
      <div class="hal-b">Get paid in 3 days. Not 30.</div>
    </div>`,

  ogilvy: () => `
    <div class="st og">
      <div class="og-h">At 2am, your best<br>idea is <em>still awake</em></div>
      <div class="og-sub">The voice recorder that never loses a thought.</div>
    </div>`,

  miller: () => `
    <div class="st">
      <div class="miller">
        <div class="miller-col">
          <h6>Wrong: you're the hero</h6>
          <p>We built the most advanced invoicing engine in India.</p>
        </div>
        <div class="miller-col win">
          <h6>Right: they're the hero</h6>
          <p>You did the work. Getting paid is our job.</p>
        </div>
      </div>
    </div>`,

  krug: () => `
    <div class="st krug">
      <div class="krug-h">Start free trial</div>
      <div class="krug-b">No card needed</div>
      <div class="ln" style="width:70%"></div>
      <div class="ln" style="width:88%"></div>
      <div class="ln" style="width:52%"></div>
    </div>`,

  nielsen: () => `
    <div class="st fpat">
      <div class="fpat-row"><i class="w" style="width:88%"></i></div>
      <div class="fpat-row"><i class="w" style="width:44%"></i></div>
      <div class="fpat-row"><i class="w o" style="width:62%"></i></div>
      <div class="fpat-row"><i class="w" style="width:30%"></i></div>
      <div class="fpat-row"><i class="w o" style="width:48%"></i></div>
      <div class="fpat-cap">first two words of each line carry the scan</div>
    </div>`,

  gardner: () => `
    <div class="st ratio">
      <div class="ratio-score bad">13:1</div>
      <div class="ratio-bar">
        <i style="width:7%;background:var(--ok)"></i>
        <i style="width:93%;background:#4a2c2c"></i>
      </div>
      <div class="ratio-lbl">1 goal · 13 other clickable things</div>
    </div>`,

  dunford: () => `
    <div class="st dun">
      <div class="dun-row"><span class="dun-k">For</span><span class="dun-v">freelance designers in India</span></div>
      <div class="dun-row"><span class="dun-k">Who</span><span class="dun-v">chase payments every month</span></div>
      <div class="dun-row"><span class="dun-k">Unlike</span><span class="dun-v">generic invoicing apps</span></div>
      <div class="dun-row"><span class="dun-k">We</span><span class="dun-v">get you paid in 3 days</span></div>
    </div>`,

  laja: () => `
    <div class="st laja">
      <div class="laja-step on"><i>1</i>Technical analysis</div>
      <div class="laja-step on"><i>2</i>Heuristic analysis</div>
      <div class="laja-step on"><i>3</i>Mouse tracking</div>
      <div class="laja-step"><i>4</i>Qualitative survey</div>
      <div class="laja-step"><i>5</i>User testing</div>
    </div>`,

  goward: () => `
    <div class="st lift">
      <div class="lift-row"><span>Value</span><span class="lift-bar"><i style="width:82%"></i></span><span>8</span></div>
      <div class="lift-row"><span>Clarity</span><span class="lift-bar"><i style="width:40%"></i></span><span>4</span></div>
      <div class="lift-row"><span>Urgency</span><span class="lift-bar"><i style="width:25%"></i></span><span>2</span></div>
      <div class="lift-row"><span>Anxiety</span><span class="lift-bar"><i style="width:60%"></i></span><span>6</span></div>
      <div class="lift-row"><span>Distract</span><span class="lift-bar"><i style="width:70%"></i></span><span>7</span></div>
    </div>`,

  wolf: () => `
    <div class="st emo">
      <div class="emo-face">🙂</div>
      <div class="emo-a">Feature: “Automated invoice reminders”</div>
      <div class="emo-b">Feeling: “Stop <span>losing sleep</span> over unpaid work.”</div>
    </div>`,

  hormozi: () => `
    <div class="st horm">
      <div class="horm-eq">
        <b>Value</b> =
        <span class="frac"><span>Dream outcome</span><span>Time × Effort</span></span>
      </div>
      <div class="tx dim" style="text-align:center;font-size:9px">Get paid in 3 days (not 30) · zero chasing</div>
      <div class="st-c"><span class="chip ok">no-brainer</span></div>
    </div>`,

  eisenberg: () => `
    <div class="st eis">
      <div class="eis-node on">Land</div>
      <div class="eis-node on">Engage</div>
      <div class="eis-node on">Convert</div>
      <div class="eis-node">Retain</div>
    </div>`,

  cialdini: () => `
    <div class="st cial">
      <div class="cial-btn">
        <span class="tx" style="font-size:10px">Book a call</span>
        <span class="btn">Book →</span>
      </div>
      <div class="cial-p">4.9 from 2,140 freelancers</div>
      <div class="cial-p">Only 3 slots left this week</div>
    </div>`,

  fogg: () => `
    <div class="st fogg">
      <div class="fogg-eq"><b>B</b> = <b>M</b> · <b>A</b> · <b>P</b></div>
      <div class="fogg-slot">
        <span class="on">motivation</span><span class="on">ease</span><span class="on">prompt</span>
      </div>
      <div class="tx dim" style="font-size:8.5px;text-align:center">all three, same moment</div>
    </div>`,

  sutherland: () => `
    <div class="st">
      <div class="suth">
        <div class="suth-card">Save ₹500<br>on fees</div>
        <div class="suth-mid">→</div>
        <div class="suth-card win">You keep<br>100% of it</div>
      </div>
    </div>`,

  kahneman: () => `
    <div class="st kahn">
      <div class="kahn-a">Save 20%<br>on renewal</div>
      <div class="kahn-b">You'll lose<br>your rate<b>₹2,400</b></div>
    </div>`,

  eyal: () => `
    <div class="st hook">
      <div class="hook-n on">Trigger</div>
      <div class="hook-n on">Action</div>
      <div class="hook-n on">Variable<br>reward</div>
      <div class="hook-n on">Investment</div>
    </div>`,

  levesque: () => `
    <div class="st quiz">
      <div class="quiz-q">What's slowing you down most?</div>
      <div class="quiz-opts">
        <span class="pick">Late payments</span>
        <span>Too many clients</span>
        <span>Admin</span>
      </div>
      <div class="quiz-out">→ shows the “get paid faster” offer</div>
    </div>`,

  wroblewski: () => `
    <div class="st form">
      <div class="form-row"><span class="form-lbl">Email</span><span class="form-inp">you@work.com</span></div>
      <div class="form-row"><span class="form-lbl">Password</span><span class="form-inp">••••••</span></div>
      <div class="form-row"><span class="form-lbl"></span><span class="form-pct">2 fields · 94% finish</span></div>
    </div>`,

  baymard: () => `
    <div class="st bay">
      <div class="bay-step on"><i class="n">1</i>Cart</div>
      <div class="bay-step on"><i class="n">2</i>Details</div>
      <div class="bay-step on"><i class="n">3</i>Pay</div>
      <div class="bay-note">no account required · no surprise fees</div>
    </div>`,

  jarrett: () => `
    <div class="st jar">
      <div class="jar-q keep"><i class="tag">need</i><span>Email?</span></div>
      <div class="jar-q cut"><i class="tag">cut</i><span>How did you hear about us?</span></div>
      <div class="jar-q cut"><i class="tag">cut</i><span>Company size?</span></div>
      <div class="jar-q keep"><i class="tag">need</i><span>What's blocking you?</span></div>
    </div>`,

  havice: () => `
    <div class="st hav">
      <div class="hav-q">What made you look for this today?</div>
      <div class="hav-q">What did you try before this?</div>
      <div class="hav-note">their words → your headlines</div>
    </div>`
};

/* ---------- render ---------- */
const jm = document.getElementById('jm');
const root = document.getElementById('sections');

SECTIONS.forEach(s => {
  const a = document.createElement('a');
  a.href = '#' + s.id;
  a.textContent = s.nav || s.title.split(' ')[0];
  jm.appendChild(a);

  const sec = document.createElement('section');
  sec.className = 'wrap sec';
  sec.id = s.id;
  sec.innerHTML =
    '<div class="sech"><h2>' + s.title + '</h2><p class="src">' + s.sub + '</p></div>' +
    '<div class="gm-grid">' +
    s.items.map(it => {
      const fn = DEMOS[it.demo];
      return '<article class="gm">' +
        '<div class="gm-top"><div class="gm-num">' + String(it.n).padStart(2, '0') + '</div>' +
        '<h3 class="gm-name">' + it.name + '</h3></div>' +
        '<p class="gm-steal">' + it.steal + '</p>' +
        '<div class="gm-stage">' + (fn ? fn() : '') + '</div>' +
        '<div class="gm-say"><b>' + it.say + '</b></div>' +
        '</article>';
    }).join('') +
    '</div>';
  root.appendChild(sec);
});

/* mobile: the "say" line is hidden by CSS for space — tap the card to reveal it */
document.querySelectorAll('.gm').forEach(card => {
  const say = card.querySelector('.gm-say');
  if (!say) return;
  card.addEventListener('click', () => {
    if (window.innerWidth > 640) return;
    say.classList.toggle('open');
  });
});

/* ---------- prompts ---------- */
const PROMPTS = {
  'p-build': `I'm building a website for [business / project].

Target visitor: [who they are and what problem they have].

Main action I want them to take: [book a call / buy / sign up / WhatsApp us].

Before writing any code, act as a team of these experts:

- Copy: Eugene Schwartz (5 levels of awareness), Joanna Wiebe (voice-of-customer copy)
- Layout: Donald Miller (StoryBrand SB7 + website wireframe), Steve Krug (Don't Make Me Think)
- Conversion: Chris Goward (LIFT model), Oli Gardner (attention ratio)
- Clicks: Robert Cialdini (7 principles of influence), BJ Fogg (B=MAP)
- Forms: Luke Wroblewski (Web Form Design), Ryan Levesque (Ask Method)

Step 1: For each expert, list the 3 principles that matter most for THIS project.
Step 2: Adapt them to my audience and offer. Be specific to my business, not generic.
Step 3: Give me a section-by-section plan: section order, what each section must do,
headline and copy, button text and placement, FAQ questions, and form fields.
Step 4: Point out anything in my current site or design that breaks these principles.

Don't build yet. Show me the plan and wait for my approval.`,

  'p-after': `Now build the site exactly from the approved plan. Keep the design clean,
but every section, headline, button and form field must follow the principles above.`,

  'p-audit': `Audit this page as Chris Goward (LIFT model), Robert Cialdini and Steve Krug.
Score each section, list what's hurting conversions, and give me the exact fixes.`
};

Object.entries(PROMPTS).forEach(([id, text]) => {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
});

document.querySelectorAll('.gm-copy').forEach(btn => {
  btn.addEventListener('click', async () => {
    const text = document.getElementById(btn.dataset.target).textContent;
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = 'Copied';
      btn.classList.add('done');
      setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('done'); }, 1600);
    } catch (e) {
      const r = document.createRange();
      r.selectNodeContents(document.getElementById(btn.dataset.target));
      const sel = window.getSelection();
      sel.removeAllRanges(); sel.addRange(r);
      btn.textContent = 'Select + copy';
    }
  });
});

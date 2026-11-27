/* ==========================================================================
 *  data.js — ALL of your homepage content lives here.
 *
 *  • Plain-text fields are escaped automatically.
 *  • Fields marked (HTML) accept inline HTML: <a href="">, <em>, <b>, <br> …
 *  • Leave a field as "" or [] to hide it. Empty sections are not rendered.
 * ========================================================================== */

window.SITE = {
  /* ---------------------------------------------------------------- Meta */
  meta: {
    title: "Zhangyi Liu",                     // browser tab title
    description: "Academic homepage of Zhangyi Liu, Ph.D. student in Management Science and Engineering at Stanford University.",
    accent: "#2b5f8e",                        // main accent color (links, tags)
    lastUpdated: "November 2026",
    newsLimit: 5,                             // news items shown before "Show all"
    // Order of the sections after "About". Remove a key to hide that section.
    // Sections shown on the home page (after About).
    sectionOrder: ["research"],
    // Sections that get their own page, opened from the top menu.
    // Available keys: "research", "news", "publications", "cv", "talks", "extras".
    pageOrder: ["publications", "cv", "extras"],
  },

  /* ------------------------------------------------------------- Profile */
  profile: {
    name: "Zhangyi Liu",
    nativeName: "",                           // optional, e.g. your name in Chinese
    title: "Ph.D. Student",
    affiliation: '<a href="https://msande.stanford.edu">Management Science and Engineering</a><br><a href="https://www.stanford.edu">Stanford University</a>', // (HTML)
    location: "Stanford, CA",
    avatar: "assets/avatar.jpg",              // falls back to initials if missing
    // Spellings of your name in author lists; these get highlighted.
    authorNames: ["Zhangyi Liu", "Z. Liu"],
    // icon: email | scholar | github | twitter | linkedin | orcid | cv | link
    links: [
      { icon: "email",    label: "Email",          url: "mailto:zhangy03@stanford.edu" },
      { icon: "scholar",  label: "Google Scholar", url: "https://scholar.google.com/citations?user=MQouGeEAAAAJ&hl=en" },
      { icon: "github",   label: "GitHub",         url: "https://github.com/" },
      { icon: "twitter",  label: "X / Twitter",    url: "https://x.com/" },
      { icon: "linkedin", label: "LinkedIn",       url: "https://www.linkedin.com/in/zhangyi-liu-88b5b1333/" },
      { icon: "orcid",    label: "ORCID",          url: "" },
      { icon: "cv",       label: "CV (PDF)",       url: "assets/cv.pdf" },
    ],
  },

  /* --------------------------------------------------------------- About */
  about: {
    // Each string is one paragraph. (HTML)
    bio: [
      'I am a first-year Ph.D. student in <a href="https://msande.stanford.edu">Management Science and Engineering (MS&amp;E)</a> at Stanford University, advised by Prof. <a href="https://joseblanchet.com/">Jose Blanchet</a>. Before Stanford, I received my B.S. in Mathematics from <a href="https://www.math.tsinghua.edu.cn">Tsinghua University</a>. My hometown is Tai\'an, a beautiful small city in Shandong, China.',
      'My earlier research centered on the theory of mathematical optimization. Large language models are now changing how research itself is done, and like many theory researchers, I am exploring the new directions this shift opens up. Prior to my Ph.D., I was fortunate to be mentored by Prof. <a href="https://rgao32.github.io/">Rui Gao</a>, Prof. <a href="https://yunzongxu.github.io/">Yunzong Xu</a>, Prof. <a href="https://www.math.cit.tum.de/en/math/people/professors/sra-suvrit/">Suvrit Sra</a>, and Prof. <a href="https://www.zhundeng.org/">Zhun Deng</a>.',
    ],
    interests: [],                            // optional short tags shown as chips
    // Optional highlighted note under the bio, e.g. job-market status. (HTML)
    notice: "",
    // Optional contact line at the end of About. text is (HTML); {wechat} becomes a
    // link that shows the QR code on hover (tap on phones).
    contact: {
      text: 'I\'m open and happy to discuss and collaborate on anything related to (but not limited to) the research areas below. Feel free to reach out by <a href="mailto:zhangy03@stanford.edu">email</a> or {wechat}!',
      wechatLabel: "WeChat",
      qr: "assets/wechat-qr.png",
      qrCaption: "Scan to add me on WeChat",
    },
  },

  /* ------------------------------------------------------------ Research */
  // Shown as its own "Research Interests" section, one row per group.
  // Each area: { title, description (HTML), points: [(HTML)] (optional) }
  research: {
    title: "Research Interests",
    intro: "",                                // optional paragraph above the groups (HTML)
    groups: [
      {
        label: "Current Research",
        areas: [
          {
            title: "Automated Mathematical Research",
            description:
              "With LLMs now solving most well-defined math problems, how can we <em>discover</em>, <em>formulate</em>, and <em>systematize</em> new mathematical knowledge?",
          },
          {
            title: "Optimization and Control of Large-Scale Systems",
            description:
              "Optimization theory and optimizers for LLM training; optimization algorithms for industrial production and manufacturing.",
          },
        ],
      },
      {
        label: "Long-term Interests",
        areas: [
          {
            title: "Mechanistic Interpretability",
            description: "How do models develop their different capabilities?",
          },
          {
            title: "Embodied Intelligence",
            description: "How can models learn to act and manipulate objects in the physical world?",
          },
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- News */
  // Newest first. text is (HTML).
  news: [
    { date: "Sep 2026", text: 'Our paper <a href="https://arxiv.org/abs/2611.08682">Transporting the Past</a>, an optimal transport view of backtracking counterfactuals, was accepted to <b>NeurIPS 2026</b>.' },
    { date: "Sep 2026", text: "Started my Ph.D. in MS&amp;E at Stanford University, advised by Prof. Jose Blanchet." },
    { date: "Jun 2026", text: "Graduated from Tsinghua University with a B.S. in Mathematics." },
    { date: "May 2026", text: 'Our paper <a href="https://arxiv.org/abs/2602.16745">PETS</a> on efficient test-time self-consistency was accepted to <b>ICML 2026</b>.' },
    { date: "Oct 2025", text: 'Our paper <a href="https://openreview.net/forum?id=FLD5JWpR67">Neural Decision Rule for Constrained Contextual Stochastic Optimization</a> was accepted to the <b>NeurIPS 2025</b> MLxOR Workshop.' },
    { date: "May 2025", text: 'Our paper on <a href="https://openreview.net/forum?id=v4DWXM93VV">mean-field Langevin descent-ascent</a> for distributional minimax optimization was accepted to <b>ICML 2025</b>.' },
  ],

  /* -------------------------------------------------------- Publications */
  // Shown under the Publications heading. (HTML)
  publicationsNote: '* denotes equal contribution. See also <a href="https://scholar.google.com/citations?user=MQouGeEAAAAJ&amp;hl=en">Google Scholar</a>.',

  // Order within a year follows this list. Fields:
  //   title, authors (array; add * or † after a name for marks), venue, venueShort,
  //   year, selected (shown in the "Selected" tab), award, image (thumbnail path),
  //   links { pdf, arxiv, code, project, slides, video, poster, ... }, bibtex, note (HTML)
  publications: [
    {
      title: "Transporting the Past: An Optimal Transport View of Backtracking Counterfactuals",
      authors: ["Zhangyi Liu*", "Pouria Fatemi*", "Suvrit Sra"],
      venue: "Advances in Neural Information Processing Systems",
      venueShort: "NeurIPS 2026",
      year: 2026,
      links: { arxiv: "https://arxiv.org/abs/2611.08682", pdf: "https://arxiv.org/pdf/2611.08682" },
      bibtex: `@inproceedings{liu2026transporting,
  title     = {Transporting the Past: An Optimal Transport View of Backtracking Counterfactuals},
  author    = {Liu, Zhangyi and Fatemi, Pouria and Sra, Suvrit},
  booktitle = {Advances in Neural Information Processing Systems},
  year      = {2026}
}`,
    },
    {
      title: "PETS: A Principled Framework Towards Optimal Trajectory Allocation for Efficient Test-Time Self-Consistency",
      authors: ["Zhangyi Liu*", "Huaizhi Qu*", "Xiaowei Yin*", "He Sun", "Yanjun Han", "Tianlong Chen", "Zhun Deng"],
      venue: "International Conference on Machine Learning",
      venueShort: "ICML 2026",
      year: 2026,
      links: {
        arxiv: "https://arxiv.org/abs/2602.16745",
        pdf: "https://arxiv.org/pdf/2602.16745",
        code: "https://github.com/ZDCSlab/PETS",
      },
      bibtex: `@inproceedings{liu2026pets,
  title     = {{PETS}: A Principled Framework Towards Optimal Trajectory Allocation for Efficient Test-Time Self-Consistency},
  author    = {Liu, Zhangyi and Qu, Huaizhi and Yin, Xiaowei and Sun, He and Han, Yanjun and Chen, Tianlong and Deng, Zhun},
  booktitle = {International Conference on Machine Learning},
  year      = {2026}
}`,
    },
    {
      title: "Convergence of Mean-Field Langevin Stochastic Descent-Ascent for Distributional Minimax Optimization",
      authors: ["Zhangyi Liu", "Feng Liu", "Rui Gao", "Shuang Li"],
      venue: "International Conference on Machine Learning",
      venueShort: "ICML 2025",
      year: 2025,
      award: "Spotlight Poster (top 2.6%)",
      links: { openreview: "https://openreview.net/forum?id=v4DWXM93VV", pdf: "https://openreview.net/pdf?id=v4DWXM93VV" },
      bibtex: `@inproceedings{liu2025convergence,
  title     = {Convergence of Mean-Field {L}angevin Stochastic Descent-Ascent for Distributional Minimax Optimization},
  author    = {Liu, Zhangyi and Liu, Feng and Gao, Rui and Li, Shuang},
  booktitle = {International Conference on Machine Learning},
  year      = {2025}
}`,
    },
    {
      title: "Neural Decision Rule for Constrained Contextual Stochastic Optimization",
      authors: ["Zhangyi Liu", "Zhongling Xu", "Feng Liu", "Rui Gao", "Shuang Li"],
      venue: "NeurIPS 2025 Workshop on Mathematical Foundations and Operational Integration of Machine Learning for Uncertainty-Aware Decision-Making (MLxOR)",
      venueShort: "NeurIPS 2025 Workshop",
      year: 2025,
      award: "Spotlight Presentation (top 4.1%)",
      links: { openreview: "https://openreview.net/forum?id=FLD5JWpR67", pdf: "https://openreview.net/pdf?id=FLD5JWpR67" },
      bibtex: `@inproceedings{liu2025neural,
  title     = {Neural Decision Rule for Constrained Contextual Stochastic Optimization},
  author    = {Liu, Zhangyi and Xu, Zhongling and Liu, Feng and Gao, Rui and Li, Shuang},
  booktitle = {NeurIPS 2025 Workshop on Mathematical Foundations and Operational Integration of Machine Learning for Uncertainty-Aware Decision-Making},
  year      = {2025}
}`,
    },
  ],

  /* ------------------------------------------------------------------ CV */
  // Every CV block is { title, items: [entry] }. Add, remove or reorder freely.
  // entry: { title (HTML), org (HTML), location, period, description (HTML), bullets: [(HTML)] }
  cv: {
    pdf: "assets/cv.pdf",                     // "Download PDF" button; "" to hide (source: cv/cv.tex)
    sections: [
      {
        title: "Education",
        items: [
          { title: "Ph.D. in Management Science and Engineering", org: "Stanford University", location: "Stanford, CA", period: "2026 – present",
            description: 'Advisor: Prof. <a href="https://joseblanchet.com/">Jose Blanchet</a>' },
          { title: "B.S. in Mathematics", org: "Department of Mathematical Sciences, Tsinghua University", location: "Beijing, China", period: "2021 – 2026" },
        ],
      },
      {
        title: "Teaching Experience",
        items: [
          { title: "Teaching Assistant, Calculus (10421065)", org: "Tsinghua University", period: "Spring 2026" },
          { title: "Teaching Assistant, Probability and Statistics (10420803)", org: "Tsinghua University", period: "Fall 2024, Spring 2025" },
        ],
      },
      {
        title: "Honors & Awards",
        items: [
          { title: "Comprehensive Merit Scholarship", org: "Tsinghua University", period: "2023, 2024, 2025" },
        ],
      },
      {
        title: "Academic Service",
        items: [
          { title: "Reviewer", org: "NeurIPS 2026" },
        ],
      },
      {
        title: "Skills",
        items: [
          { title: "Programming", description: "Python, LaTeX, R, Mathematica" },
          { title: "Languages", description: "Chinese (native), English (fluent; TOEFL 104)" },
        ],
      },
    ],
  },

  /* --------------------------------------------------------------- Talks */
  // { date, title, event (HTML), links: { slides, video } }
  talks: [],

  /* -------------------------------------------------------- Extra sections */
  // Any number of free-form sections; each gets its own nav entry. html is (HTML).
  extraSections: [
    {
      id: "misc",
      title: "Misc",
      html: `<p>I am generally interested in music, photography, and travel (and anything interesting, really).
             With the rapid progress of large language models, I suspect my work may eventually be replaced by AI,
             so I have come to treasure the things AI cannot replace even more.
             The details here will probably take some time to build.</p>`,
    },
  ],

  /* -------------------------------------------------------------- Footer */
  footer: "", // extra footer text (HTML), e.g. a visitor counter or credits
};

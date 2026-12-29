// @ts-check

/**
 * Sidebar organized around the five proposed djay Pro documentation pillars
 * plus supporting assessment notes.
 *
 * @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
const sidebars = {
  docsSidebar: [
    {
      type: 'category',
      label: '0. Get Started',
      items: [
        'get-started/first-steps',
        'get-started/interface-basics',
        'get-started/your-first-mix',
      ],
    },
    {
      type: 'category',
      label: '1. Audio & Stem Routing',
      items: [
        'routing/decks',
        'routing/crossfader',
        { type: 'doc', id: 'routing/cue-master', className: 'sidebar-pro' },
        { type: 'doc', id: 'routing/neural-mix', className: 'sidebar-pro' },
      ],
    },
    {
      type: 'category',
      label: '2. Real-Time Modulation',
      items: [
        'modulation/eq',
        'modulation/filters',
        { type: 'doc', id: 'modulation/crossfader-fx', className: 'sidebar-pro' },
        'modulation/tempo',
      ],
    },
    {
      type: 'category',
      label: '3. Phrasing & Live Performance',
      items: [
        'performance/hot-cues',
        { type: 'doc', id: 'performance/magic-cue-points', className: 'sidebar-pro' },
        'performance/loops',
        'performance/tracksense',
        { type: 'doc', id: 'performance/automix', className: 'sidebar-pro' },
      ],
    },
    {
      type: 'category',
      label: '4. Sources & Curation',
      items: [
        'curation/libraries',
        'curation/match',
        'curation/bookmarks',
        { type: 'doc', id: 'curation/sampler-looper', className: 'sidebar-pro' },
      ],
    },
    {
      type: 'category',
      label: '5. External Devices & I/O',
      items: [
        { type: 'doc', id: 'devices/controllers', className: 'sidebar-pro' },
        { type: 'doc', id: 'devices/dvs', className: 'sidebar-pro' },
        { type: 'doc', id: 'devices/audio-interfaces', className: 'sidebar-pro' },
        'devices/osc',
      ],
    },
    {
      type: 'category',
      label: 'Assessment Notes',
      items: [
        'assessment/task-1-rationale',
        'assessment/task-2-bookmarks-review',
        'assessment/task-3-magic-cue-points-review',
        'assessment/task-5-final-questions',
      ],
    },
  ],
};

export default sidebars;

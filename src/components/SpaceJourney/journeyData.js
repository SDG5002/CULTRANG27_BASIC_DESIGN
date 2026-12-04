/**
 * CONTACT page content: one planet per CULTRANG team, each with its heads/executives, plus the web team.
 * PLACEHOLDER team-member names, photos, emails and LinkedIn links (photos are random picks from
 * public/assets/team): replace them with the real ones. Web team names are real; their photos are not yet.
 *
 * planet.type: 'ocean' | 'lava' | 'gas' | 'ice' | 'rocky' | 'aurora'
 * planet.size: [minPx, vw, maxPx]  -> clamp(minPx, vw, maxPx)
 */
export const journeyIntro = {
  kicker: 'Contact · Mission control',
  title: 'MEET THE CREW BEHIND CULTRANG.',
  subtitle: 'Every team is its own world. Fly past each planet to find who to reach out to.',
  cue: 'Scroll to launch'
};

export const journeyOutro = {
  title: 'SAY HELLO.',
  subtitle: 'cultrang@iitgoa.ac.in · IIT Goa, Farmagudi, Ponda 403401'
};

/** One planet per CULTRANG team (the web team has its own section after these, not a planet). */
export const journeyEvents = [
  {
    id: 'overall-head',
    team: 'Overall Head',
    tagline: 'CULTRANG ’27',
    members: [
      {
        name: 'Aarav Mehta',
        role: 'Overall Head',
        image: '/assets/team/p1.png',
        email: 'overallhead@cultrang.in',
        linkedin: 'https://www.linkedin.com/'
      }
    ],
    planet: {
      name: 'Overall Head',
      type: 'ocean',
      seed: 11,
      size: [
        130,
        15,
        230
      ],
      glow: '#4cc9ff',
      spin: 60,
      tilt: -12,
      palette: {
        ocean: [
          [
            0,
            '#031a3d'
          ],
          [
            0.7,
            '#0a4f8f'
          ],
          [
            1,
            '#2a9fd6'
          ]
        ],
        land: [
          [
            0,
            '#d9c58a'
          ],
          [
            0.18,
            '#3f7d3a'
          ],
          [
            0.6,
            '#2a5a2a'
          ],
          [
            0.85,
            '#7a6a55'
          ],
          [
            1,
            '#e9eef2'
          ]
        ]
      }
    }
  },
  {
    id: 'cultural',
    team: 'Cultural Events',
    tagline: 'Stage, Music & Dance',
    members: [
      {
        name: 'Ananya Iyer',
        role: 'Head',
        image: '/assets/team/p2.png',
        email: 'cultural@cultrang.in',
        linkedin: 'https://www.linkedin.com/'
      },
      {
        name: 'Vikram Desai',
        role: 'Head',
        image: '/assets/team/p9.png',
        email: 'cultural@cultrang.in',
        linkedin: 'https://www.linkedin.com/'
      },
      {
        name: 'Meera Pai',
        role: 'Executive',
        image: '/assets/team/p4.png',
        email: 'cultural@cultrang.in',
        linkedin: 'https://www.linkedin.com/'
      }
    ],
    planet: {
      name: 'Cultural Events',
      type: 'gas',
      seed: 5,
      size: [
        150,
        18,
        280
      ],
      glow: '#ffc58a',
      spin: 90,
      tilt: -20,
      palette: [
        [
          0,
          '#5a3a22'
        ],
        [
          0.25,
          '#b0814f'
        ],
        [
          0.5,
          '#e8cfa0'
        ],
        [
          0.75,
          '#c49460'
        ],
        [
          1,
          '#f6e7c8'
        ]
      ],
      storm: '#d9773f',
      ring: {
        colors: [
          '#e9d2a8',
          '#b99668',
          '#f4e4c4',
          '#8d7354'
        ]
      }
    }
  },
  {
    id: 'sponsorship',
    team: 'Sponsorship',
    tagline: 'Sponsorship Core Team',
    members: [
      {
        name: 'Siddharth Rane',
        role: 'Head',
        image: '/assets/team/p3.png',
        email: 'sponsorship@cultrang.in',
        linkedin: 'https://www.linkedin.com/'
      },
      {
        name: 'Riya Sawant',
        role: 'Executive',
        image: '/assets/team/p7.png',
        email: 'sponsorship@cultrang.in',
        linkedin: 'https://www.linkedin.com/'
      }
    ],
    planet: {
      name: 'Sponsorship',
      type: 'gas',
      seed: 63,
      size: [
        140,
        16,
        250
      ],
      glow: '#b47bff',
      spin: 70,
      tilt: 14,
      palette: [
        [
          0,
          '#1d0b3a'
        ],
        [
          0.3,
          '#4b1f86'
        ],
        [
          0.55,
          '#8a4fd6'
        ],
        [
          0.8,
          '#d68ff0'
        ],
        [
          1,
          '#f7d6ff'
        ]
      ],
      storm: '#ff8bd8'
    }
  },
  {
    id: 'marketing',
    team: 'Marketing',
    tagline: 'Outreach & Promotions',
    members: [
      {
        name: 'Karan Bhat',
        role: 'Head',
        image: '/assets/team/p10.png',
        email: 'marketing@cultrang.in',
        linkedin: 'https://www.linkedin.com/'
      }
    ],
    planet: {
      name: 'Marketing',
      type: 'rocky',
      seed: 52,
      size: [
        115,
        13,
        200
      ],
      glow: '#ff8a5c',
      spin: 65,
      tilt: -6,
      palette: [
        [
          0,
          '#2a0f0a'
        ],
        [
          0.3,
          '#6e2a18'
        ],
        [
          0.55,
          '#b4532c'
        ],
        [
          0.8,
          '#e08a52'
        ],
        [
          1,
          '#ffd2a8'
        ]
      ]
    }
  },
  {
    id: 'design',
    team: 'Design',
    tagline: 'Design Team',
    members: [
      {
        name: 'Tanvi Joshi',
        role: 'Head',
        image: '/assets/team/p7.png',
        email: 'design@cultrang.in',
        linkedin: 'https://www.linkedin.com/'
      },
      {
        name: 'Arjun Kamat',
        role: 'Executive',
        image: '/assets/team/p1.png',
        email: 'design@cultrang.in',
        linkedin: 'https://www.linkedin.com/'
      }
    ],
    planet: {
      name: 'Design',
      type: 'aurora',
      seed: 34,
      size: [
        130,
        15,
        230
      ],
      glow: '#ff7ad9',
      spin: 95,
      tilt: 18,
      palette: [
        [
          0,
          '#1a0626'
        ],
        [
          0.3,
          '#4a1356'
        ],
        [
          0.55,
          '#a02c8c'
        ],
        [
          0.78,
          '#ff7ad9'
        ],
        [
          1,
          '#ffd6f2'
        ]
      ],
      storm: '#8a5cff',
      ring: {
        colors: [
          '#ffb3ea',
          '#c78bff',
          '#ffe0f6'
        ],
        thin: true
      }
    }
  },
  {
    id: 'media',
    team: 'Media',
    tagline: 'Media Team',
    members: [
      {
        name: 'Nikhil Prabhu',
        role: 'Head',
        image: '/assets/team/p9.png',
        email: 'media@cultrang.in',
        linkedin: 'https://www.linkedin.com/'
      },
      {
        name: 'Sana Shaikh',
        role: 'Executive',
        image: '/assets/team/p2.png',
        email: 'media@cultrang.in',
        linkedin: 'https://www.linkedin.com/'
      },
      {
        name: 'Omkar Gaonkar',
        role: 'Executive',
        image: '/assets/team/p5.png',
        email: 'media@cultrang.in',
        linkedin: 'https://www.linkedin.com/'
      }
    ],
    planet: {
      name: 'Media',
      type: 'ice',
      seed: 41,
      size: [
        120,
        14,
        220
      ],
      glow: '#9fe8ff',
      spin: 75,
      tilt: 24,
      palette: [
        [
          0,
          '#5f7fb0'
        ],
        [
          0.35,
          '#a8c8e8'
        ],
        [
          0.7,
          '#e2f2ff'
        ],
        [
          1,
          '#ffffff'
        ]
      ],
      ring: {
        colors: [
          '#bfe9ff',
          '#7fb2e0',
          '#e6f6ff'
        ],
        thin: true
      }
    }
  },
  {
    id: 'decor',
    team: 'Decor',
    tagline: 'Decor Team',
    members: [
      {
        name: 'Pooja Naik',
        role: 'Head',
        image: '/assets/team/p4.png',
        email: 'decor@cultrang.in',
        linkedin: 'https://www.linkedin.com/'
      }
    ],
    planet: {
      name: 'Decor',
      type: 'gas',
      seed: 77,
      size: [
        120,
        14,
        215
      ],
      glow: '#5ef2a0',
      spin: 80,
      tilt: -16,
      palette: [
        [
          0,
          '#04201a'
        ],
        [
          0.3,
          '#0d4a3a'
        ],
        [
          0.55,
          '#1f8a66'
        ],
        [
          0.8,
          '#6fe0a8'
        ],
        [
          1,
          '#d8ffe9'
        ]
      ],
      storm: '#f2d35e'
    }
  }
];

/** Shown after the last team planet, before the final destination. */
export const webTeam = {
  title: 'OUR WEB TEAM',
  subtitle: 'The crew that built this universe, one pixel at a time.',
  groups: [
    {
      label: 'Heads',
      size: 'lg',
      members: [
        {
          name: 'Darshan Bajeja',
          role: 'Web Head',
          image: '/assets/team/p1.png',
          email: 'web@cultrang.in',
          linkedin: 'https://www.linkedin.com/'
        },
        {
          name: 'Shivam Rajan',
          role: 'Web Head',
          image: '/assets/team/p5.png',
          email: 'web@cultrang.in',
          linkedin: 'https://www.linkedin.com/'
        }
      ]
    },
    {
      label: 'UI Designers',
      size: 'md',
      members: [
        {
          name: 'Sudesh Gosavi',
          role: 'UI Designer',
          image: '/assets/team/p9.png',
          email: 'web@cultrang.in',
          linkedin: 'https://www.linkedin.com/'
        },
        {
          name: 'Soniya Kumavat',
          role: 'UI Designer',
          image: '/assets/team/p2.png',
          email: 'web@cultrang.in',
          linkedin: 'https://www.linkedin.com/'
        }
      ]
    },
    {
      label: 'Web Developers',
      size: 'sm',
      members: [
        {
          name: 'Pranay Macchi',
          role: 'Web Developer',
          image: '/assets/team/p3.png',
          email: 'web@cultrang.in',
          linkedin: 'https://www.linkedin.com/'
        },
        {
          name: 'Jeet Sakhariya',
          role: 'Web Developer',
          image: '/assets/team/p10.png',
          email: 'web@cultrang.in',
          linkedin: 'https://www.linkedin.com/'
        },
        {
          name: 'Kushagra Jindal',
          role: 'Web Developer',
          image: '/assets/team/p6.png',
          email: 'web@cultrang.in',
          linkedin: 'https://www.linkedin.com/'
        },
        {
          name: 'Vaibhav Mishra',
          role: 'Web Developer',
          image: '/assets/team/p8.png',
          email: 'web@cultrang.in',
          linkedin: 'https://www.linkedin.com/'
        },
        {
          name: 'Abhinav',
          role: 'Web Developer',
          image: '/assets/team/p4.png',
          email: 'web@cultrang.in',
          linkedin: 'https://www.linkedin.com/'
        }
      ]
    }
  ]
};

/** The destination planet shown at the end of the section. */
export const finalPlanet = {
  name: 'CULTRANG',
  type: 'aurora',
  seed: 88,
  glow: '#5ef2d6',
  spin: 140,
  tilt: -8,
  palette: [
    [
      0,
      '#04142a'
    ],
    [
      0.3,
      '#0d3c5c'
    ],
    [
      0.55,
      '#137a85'
    ],
    [
      0.75,
      '#3fd0b8'
    ],
    [
      1,
      '#c8fff2'
    ]
  ],
  storm: '#9a7bff',
  ring: {
    colors: [
      '#7ff5e0',
      '#6d7bff',
      '#c3fff4',
      '#9a6bff'
    ]
  }
};

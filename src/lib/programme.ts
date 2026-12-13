import {forum} from './forum';

export type ProgrammeItem = {
  time: string;
  title: string;
  presenter?: string;
  code?: string;
  kind?: 'break' | 'discussion';
};

type ProgrammeBlock = {
  heading?: string;
  items: ProgrammeItem[];
};

export type ProgrammeDay = {
  id: string;
  date: string;
  label: string;
  venue: string;
  blocks: ProgrammeBlock[];
};

const sessionOne = 'Session 1 · Compact Objects, Accretion and High-Energy Transients';
const sessionThree = 'Session 3 · Galaxies, Star Formation and Planetary Systems';

export const programme: ProgrammeDay[] = [
  {
    id: 'day-1',
    date: forum.meetingStart,
    label: 'Monday, 14 December',
    venue: 'KIAA, Peking University',
    blocks: [
      {
        items: [
          {time: '09:00–09:30', title: 'Check-in and poster setup'},
          {time: '09:30–09:40', title: 'Opening remarks', presenter: 'Luis Ho'}
        ]
      },
      {
        heading: sessionOne,
        items: [
          {time: '09:40–09:55', code: 'T01', title: 'SMBH Accretion Fed by Nuclear Star Cluster Winds', presenter: 'Zhao Su'},
          {time: '09:55–10:10', code: 'T02', title: 'Caustic Lensing in QPEs', presenter: 'Abhishek Chowdhuri'},
          {time: '10:10–10:25', code: 'T03', title: 'Probing the Central Engines of Gamma-Ray Bursts through Prompt Emission', presenter: 'Chen-Wei Wang'}
        ]
      },
      {
        heading: 'Poster flash talks',
        items: [
          {
            time: '10:25–10:30', code: 'P02', presenter: 'Junkai Wang',
            title: 'Quantum Gravity Meets DESI: Implication from Swampland Conjectures and the Future of Cosmic Acceleration'
          },
          {time: '10:30–10:35', code: 'P04', title: 'Probing the ISM with pulsar scintillation', presenter: 'Qiuyi He'}
        ]
      },
      {
        items: [{time: '10:35–11:40', kind: 'break', title: 'Group photo, coffee, and poster viewing'}]
      },
      {
        heading: sessionOne + ' (continued)',
        items: [
          {
            time: '11:40–11:55', code: 'T04', presenter: 'Ayush Hazarika',
            title: 'Photon ring dimming as a signature of photon-axion conversion around a naked singularity'
          },
          {
            time: '11:55–12:10', code: 'T05', presenter: 'Fujia Li',
            title: 'Deep FAST HI Observations of Low-Column-Density Gas across the Disk—CGM Transition of NGC 3198'
          }
        ]
      },
      {items: [{time: '12:10–14:10', kind: 'break', title: 'Lunch'}]},
      {
        heading: 'Session 2 · Galaxies, Gas Physics and Cosmic Baryons',
        items: [
          {
            time: '14:10–14:25', code: 'T06', presenter: 'Jessica Doppel',
            title: 'Gems and Galaxies at Cosmic Dawn: the formation of star clusters and tiny galaxies at z > 6 with LYRA'
          },
          {time: '14:25–14:40', code: 'T07', title: 'Emulating non-equilibrium ISM chemistry with machine learning', presenter: 'David Robinson'},
          {time: '14:40–14:55', code: 'T08', title: 'Exploring Hot Baryons around Nearby Galaxies', presenter: 'Lin He'},
          {
            time: '14:55–15:10', code: 'T09', presenter: 'Ran Gao',
            title: 'Probabilistic foreground diagnostics from dispersion measure excess in individual fast radio bursts'
          }
        ]
      },
      {
        items: [
          {time: '15:10–16:10', kind: 'break', title: 'Coffee and poster viewing'},
          {time: '16:10–16:50', kind: 'discussion', title: 'Discussion on AI in research and cross-institutional collaboration'},
          {time: 'Time TBD', kind: 'break', title: 'Forum dinner at Nongyuan Restaurant, Peking University'}
        ]
      }
    ]
  },
  {
    id: 'day-2',
    date: forum.meetingEnd,
    label: 'Tuesday, 15 December',
    venue: 'Center for Faculty Development, Tsinghua University',
    blocks: [
      {
        items: [
          {time: '09:00–09:30', title: 'Check-in and poster setup'},
          {time: '09:30–09:40', title: 'Welcome and announcements'}
        ]
      },
      {
        heading: sessionThree,
        items: [
          {
            time: '09:40–09:55', code: 'T10', presenter: 'Xuelun Mei',
            title: 'Episodic Star Formation and the Origin of the Fundamental Metallicity Relation: Insights from TNG 100'
          },
          {
            time: '09:55–10:10', code: 'T11', presenter: 'Shouyi Wang',
            title: 'Chandra Lensing-cluster Ultradeep Extragalactic Survey (CLUES) I: A 2 Ms Point-Source Catalog of the Abell 2744 Field'
          },
          {time: '10:10–10:25', code: 'T12', title: 'Characterizing the spatial hierarchy of star-formation at z > 1', presenter: 'Boris S. Kalita'}
        ]
      },
      {
        heading: 'Poster flash talks',
        items: [
          {time: '10:25–10:30', code: 'P05', title: 'A Spatial Perspective on Overlapping Gravitational-Wave Signals', presenter: 'Han Wang'},
          {time: '10:30–10:35', code: 'P06', title: 'Probing Observational Implications of Recoiling Monster Black Holes', presenter: 'Abhishri Shrivastava'}
        ]
      },
      {items: [{time: '10:35–11:40', kind: 'break', title: 'Coffee and poster viewing'}]},
      {
        heading: sessionThree + ' (continued)',
        items: [
          {
            time: '11:40–11:55', code: 'T13', presenter: 'Leon-Alexander Huehn',
            title: 'Late Infall onto Protoplanetary Disks: Reshaping our Interpretation of Substructures'
          },
          {
            time: '11:55–12:10', code: 'T14', presenter: 'Xinyan Hua',
            title: 'Generating Exoplanet Transmission Spectra with Conditional Diffusion Models'
          }
        ]
      },
      {items: [{time: '12:10–14:10', kind: 'break', title: 'Lunch'}]},
      {
        heading: 'Session 4 · Gravitational Waves and Strong-Field Gravity',
        items: [
          {
            time: '14:10–14:25', code: 'T15', presenter: 'Hong Guo',
            title: 'The scalar-body interaction at first-order self-force level on the Kerr Extreme-Mass-Ratio-Inspiral system'
          },
          {time: '14:25–14:40', code: 'T16', title: 'Exceptional point excitation by a plunging particle', presenter: 'Liang-Bi Wu'},
          {
            time: '14:40–14:55', code: 'T17', presenter: 'Debtroy Das',
            title: 'Testing General Relativity using Binary Black Hole Orbital Frequency Evolution on Time-Frequency plane'
          },
          {time: '14:55–15:10', code: 'T18', title: 'BinaryGFH-V2: Search for GWs from Dark-Dressed PBHs', presenter: 'Charchit Kumar Sethi'}
        ]
      },
      {
        items: [
          {time: '15:10–16:10', kind: 'break', title: 'Coffee and poster viewing'},
          {time: '16:10–16:50', kind: 'discussion', title: 'Discussion on career development, funding and fellowships'},
          {time: '16:50–17:00', title: 'Presentation awards and closing remarks'}
        ]
      }
    ]
  }
];

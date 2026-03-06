// ─── Roles ────────────────────────────────────────────────────────────────────
export const ROLES = ['Super Admin', 'Department Admin', 'City Officer', 'Analyst', 'Auditor'];

// ─── Role → Allowed APIs ──────────────────────────────────────────────────────
export const ROLE_APIS = {
  'Super Admin':      ['Traffic API', 'Water API', 'Power API', 'Audit Logs'],
  'Department Admin': ['Traffic API', 'Water API'],
  'City Officer':     ['Traffic API', 'Power API'],
  'Analyst':          ['Traffic API', 'Water API', 'Power API'],
  'Auditor':          ['Audit Logs'],
};

// ─── Read-Only Roles ──────────────────────────────────────────────────────────
export const READ_ONLY_ROLES = ['Analyst'];

// ─── Mock API Data ────────────────────────────────────────────────────────────
export const API_DATA = {
  'Traffic API': {
    icon: '🚦',
    color: '#00d4ff',
    glow: 'rgba(0,212,255,.3)',
    data: {
      city: 'Metro City',
      congestionLevel: 'Moderate',
      activeIncidents: 3,
      avgSpeed: '34 km/h',
      monitoredZones: 48,
      uptime: '99.8%',
    },
  },
  'Water API': {
    icon: '💧',
    color: '#00ff9d',
    glow: 'rgba(0,255,157,.3)',
    data: {
      zone: 'North',
      consumption: '1.2M Liters',
      status: 'Normal',
      pressure: '4.2 bar',
      treatmentPlants: 6,
      quality: 'A+',
    },
  },
  'Power API': {
    icon: '⚡',
    color: '#ffd700',
    glow: 'rgba(255,215,0,.3)',
    data: {
      affectedAreas: 2,
      status: 'Restoration in progress',
      gridLoad: '78%',
      renewable: '42%',
      substations: 14,
      efficiency: '94%',
    },
  },
};

// ─── Role Badge Colors ────────────────────────────────────────────────────────
export const ROLE_COLORS = {
  'Super Admin':      '#ff6b9d',
  'Department Admin': '#00d4ff',
  'City Officer':     '#ffd700',
  'Analyst':          '#00ff9d',
  'Auditor':          '#a78bfa',
};

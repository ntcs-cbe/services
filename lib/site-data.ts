/**
 * All content for the homepage. Every fact already existed on the live site
 * (service lists, brands, reviews, rating, contact details, map).
 */

export const BRAND = 'New Technology';
export const PLACE = 'Singanallur, Coimbatore';
export const PHONE_DISPLAY = '+91 90422 55557';
export const PHONE_HREF = 'tel:+919042255557';
export const PHONE2_DISPLAY = '+91 90802 55557';
export const PHONE2_HREF = 'tel:+919080255557';
export const ADDRESS = 'No. 25, 1st Floor, SRK Complex, Kamarajar Road, near IndusInd Bank, opp. Singanallur Bus Stand, Coimbatore 641015';
export const MAPS_HREF = 'https://maps.app.goo.gl/QYdfg2LDWABD1ixV9';
export const COORDS = { lat: 11.00151, lng: 77.0288831 };
export const MAP_EMBED = `https://www.google.com/maps?q=${COORDS.lat},${COORDS.lng}&z=17&output=embed`;

export const HOURS = [
  { days: 'Every day', time: '8:30 AM – 9:30 PM' },
];

export const AREAS = [
  'Singanallur', 'Irugur', 'Vellalore', 'Vasantha Mill', 'ESI', 'Varadharajapuram',
  'Chinniampalayam', 'Ramanathapuram', 'Ondipudur', 'Peelamedu', 'Sulur',
];

export const GOOGLE = {
  rating: 4.7,
  reviewCount: '4,597',
  breakdown: [
    { stars: 5, pct: 79.3, count: '3,645' },
    { stars: 4, pct: 15.8, count: '728' },
    { stars: 3, pct: 3.0, count: '139' },
    { stars: 2, pct: 0.8, count: '39' },
    { stars: 1, pct: 1.0, count: '46' },
  ],
  href: 'https://maps.app.goo.gl/QYdfg2LDWABD1ixV9',
};

export const REVIEWS = [
  { name: 'S. Karthik', place: 'Singanallur', device: 'MacBook Pro M1', issue: 'Liquid damage recovery', when: '3 days ago',
    text: 'Spilled coffee over my MacBook keyboard. They did ultrasonic deoxidation and micro-soldered two corroded ICs. All files intact.' },
  { name: 'Priya M.', place: 'Ramanathapuram', device: 'iPhone 14 Pro', issue: 'Display replacement', when: '1 week ago',
    text: 'Replaced with an OEM display in 35 minutes while I waited. True Tone and 120Hz work flawlessly.' },
  { name: 'Arun Kumar', place: 'Irugur', device: 'ASUS ROG Strix', issue: 'Thermal repaste & fan fix', when: '2 weeks ago',
    text: 'Dual heatsinks cleaned, fresh thermal paste and a new blower fan. Temps dropped by 28°C.' },
  { name: 'Vignesh N.', place: 'Vellalore', device: 'Dell XPS 15', issue: 'Battery replacement', when: '3 weeks ago',
    text: 'Swollen battery replaced in 25 minutes, plus a free diagnostic on SSD and RAM.' },
  { name: 'R. Selvi', place: 'ESI / Varadharajapuram', device: 'Samsung Galaxy S23 Ultra', issue: 'Type-C port & mic repair', when: '1 month ago',
    text: 'Other shops wanted a full board swap. Here the sub-board pin was repaired under the microscope in 40 minutes.' },
  { name: 'Manoj P.', place: 'Peelamedu', device: 'Lenovo ThinkPad', issue: 'Power IC repair', when: '1 month ago',
    text: 'Totally dead laptop. They found a blown power rail capacitor and replaced the charging IC.' },
];

export const MOBILE_BRANDS = [
  { name: 'Apple', icon: 'SiApple', color: '#111827' },
  { name: 'Samsung', icon: 'SiSamsung', color: '#1428A0' },
  { name: 'Google Pixel', icon: 'SiGoogle', color: '#4285F4' },
  { name: 'OnePlus', icon: 'SiOneplus', color: '#F5010C' },
  { name: 'Xiaomi', icon: 'SiXiaomi', color: '#FF6900' },
  { name: 'Vivo', icon: 'SiVivo', color: '#415FFF' },
  { name: 'Oppo', icon: 'SiOppo', color: '#008557' },
] as const;

export const LAPTOP_BRANDS = [
  { name: 'Apple', icon: 'SiApple', color: '#111827' },
  { name: 'Dell', icon: 'SiDell', color: '#007DB8' },
  { name: 'Lenovo', icon: 'SiLenovo', color: '#E2231A' },
  { name: 'HP', icon: 'SiHp', color: '#0096D6' },
  { name: 'ASUS', icon: 'SiAsus', color: '#00539B' },
  { name: 'Acer', icon: 'SiAcer', color: '#83B81A' },
  { name: 'ThinkPad', icon: 'SiThinkpad', color: '#111827' },
] as const;

export const MOBILE_REPAIRS = [
  { code: '01', name: 'Back panel', time: '', note: 'Back panel replacement.' },
  { code: '02', name: 'Battery replacement', time: '20 min', note: 'Fresh cell, battery health restored, resealed.' },
  { code: '03', name: 'Blank screen', time: 'Same day', note: 'Backlight, connector and display power rails traced.' },
  { code: '04', name: 'Camera', time: '45 min', note: 'Rear module, lens glass and autofocus calibration.' },
  { code: '05', name: 'CC board', time: '45 min', note: 'Charging daughterboard for corrosion or mic faults.' },
  { code: '06', name: 'CC pin', time: '45 min', note: 'USB-C and Lightning port micro-soldering.' },
  { code: '07', name: 'Dead phone', time: 'Same day', note: 'Bench power-draw analysis to trace shorted rails.' },
  { code: '08', name: 'Display replacement', time: '20 min', note: 'Calibrated OEM-grade panel, True Tone transfer.' },
  { code: '09', name: 'Hanging problem', time: 'Same day', note: 'Thermal, storage health and firmware clean-up.' },
  { code: '10', name: 'IC repair', time: '1–2 days', note: 'Component-level BGA rework on key ICs.' },
  { code: '11', name: 'Network issues', time: 'Same day', note: 'RF, antenna flex and SIM tray diagnostics.' },
  { code: '12', name: 'Password removal', time: 'Same day', note: 'Ownership-verified unlock and factory recovery.' },
  { code: '13', name: 'Power & volume button', time: '45 min', note: 'Side-switch flex for stuck or dead keys.' },
  { code: '14', name: 'Reinstall OS', time: '45 min', note: 'Clean iOS and Android flashing to clear boot loops.' },
  { code: '15', name: 'Water lock', time: 'Same day', note: 'Ultrasonic board cleaning to clear corrosion.' },
];

export const LAPTOP_GROUPS = [
  { title: 'Board & power', items: ['Chip Level Repair', 'Motherboard Repair', 'IC Repair', 'Heating Problem', 'Auto Off', 'Charging Issues', 'USB Not Working'] },
  { title: 'Display, battery & body', items: ['Display Replacements', 'Screen', 'Screen Blank', 'Battery', 'CMOS Battery', 'Hinges Problem', 'Keyboard', 'Panel', 'Mousepad', 'Speaker Not Working'] },
  { title: 'Software & upgrades', items: ['OS Installation', 'Application Installation', 'Microsoft Office', 'Data Copy', 'Password Removal', 'Slow Fix', 'RAM Upgrade', 'Upgrade SSD', 'Laptop Service'] },
];

/** Starting prices in rupees, as given by the owner. Keys match the repair names above. */
export const MOBILE_PRICES: Record<string, { label?: string; from: number }[]> = {
  'Back panel': [{ from: 299 }],
  'Battery replacement': [{ from: 899 }],
  'CC board': [{ from: 349 }],
  'CC pin': [{ from: 149 }],
  'Display replacement': [{ label: 'LCD', from: 699 }, { label: 'LED', from: 3499 }],
  'IC repair': [{ from: 999 }],
  'Power & volume button': [{ from: 99 }],
};

export const LAPTOP_PRICES: Record<string, number> = {
  'Display Replacements': 1499,
  'Battery': 999,
  'Panel': 1499,
  'Keyboard': 999,
  'OS Installation': 599,
  'Microsoft Office': 499,
};

export const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;
export const mobilePriceText = (name: string) =>
  MOBILE_PRICES[name]?.map((p) => `${p.label ? `${p.label} ` : ''}from ${rupees(p.from)}`).join(', ');

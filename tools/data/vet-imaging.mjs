export default {
  'vetix-s300': {
    tagline: 'Mindray’s combined veterinary X-ray and DR system, with a 32 kW generator and 43 x 43 cm detector for the clinic.',
    summary: [
      'The VetiX S300 brings the generator, floating table and digital radiography detector together as one veterinary imaging system. It is built around a 32 kW high-frequency generator and a floating four-way table-top, with the detector and workstation included.',
      'Mindray designed the workflow for a single operator, with on-screen positioning guidance, one-key power on and off, and voice-controlled exposure. A capacitor-assisted generator avoids the need for a three-phase power installation.'
    ],
    features: [
      'iShotHelper gives step-by-step positioning guidance for each view',
      'iSolo single-operator workflow keeps the whole exam on one interface',
      'iVocal voice-controlled exposure frees the operator’s hands',
      'iFast one-key power on and off, and automatic move to the next position after exposure',
      'Floating four-way table-top with electromagnetic brakes',
      'Caesium iodide detector with a preview time of 2.3 seconds',
      'Optional touchscreen'
    ],
    glance: [
      ['Generator', '32 kW, constant potential'],
      ['Tube voltage', '40 to 125 kVp'],
      ['Tube current', '10 to 500 mA'],
      ['Exposure time', '0.001 to 8 s'],
      ['Detector', 'CsI, 3072 x 3072 pixels, 140 µm, 16-bit'],
      ['Table-top', 'Floating, 4-way, 150 cm (120 cm optional)'],
      ['Maximum patient weight', '80 kg'],
      ['Detector protection', 'IP54']
    ],
    uses: ['Veterinary clinics', 'Veterinary hospitals', 'General radiography']
  },

  'vetipad-m1': {
    tagline: 'Wireless veterinary DR detector from Mindray, available in 35 x 43 cm (M1) and 43 x 43 cm (M1 Plus) sizes.',
    summary: [
      'The VetiPad M1 and M1 Plus are wireless digital detectors with a caesium iodide scintillator. They are suited to adding DR to an existing X-ray generator, as automatic exposure detection lets them work with a normal generator or monobloc.',
      'The imaging software is derived from the VetiX S300 and includes tools made for animals, such as positioning guidance, cardiac and orthopaedic measurements and long-bone image stitching.'
    ],
    features: [
      'Automatic exposure detection (AED) works with a normal generator or monobloc',
      'iShotHelper positioning guidance for each view',
      'iMeasure tools for VHS, RLAD, VLAS, HD and TPLO measurements',
      'Image stitching for long bones, plus image post-processing',
      'Wireless (IEEE 802.11 n/ac) or wired Ethernet connection',
      '1 m drop protection and IP54 dust and splash resistance'
    ],
    glance: [
      ['Scintillator', 'Caesium iodide (CsI)'],
      ['Image area', 'M1: 35 x 43 cm; M1 Plus: 43 x 43 cm'],
      ['Pixel size', '140 µm'],
      ['Bit depth', '16-bit'],
      ['DQE', '70%'],
      ['Spatial resolution', '3.6 lp/mm'],
      ['Energy range', '40 to 150 kVp'],
      ['Weight with battery', 'M1: 3.3 kg; M1 Plus: 4 kg']
    ],
    uses: ['Retrofitting DR to an existing generator', 'Veterinary clinics', 'Orthopaedic and cardiac measurement']
  },

  'neovet': {
    tagline: 'Sedecal veterinary X-ray table with the generator built in, for clinics that want a complete radiography room.',
    summary: [
      'NEOVet is a Sedecal veterinary X-ray system with the generator built into the table. It has a 32 kW high-frequency generator and a four-way floating table-top.',
      'Exposure settings are set from a touchscreen with anatomical programmed radiography (APR), and fixed or variable focus-to-film distance options are offered. It works with Agfa CR or DR.'
    ],
    features: [
      'Generator built into the table',
      '32 kW high-frequency generator',
      'Four-way floating table-top',
      'Touchscreen anatomical programmed radiography (APR)',
      'Fixed or variable focus-to-film distance options',
      'Works with Agfa CR or DR'
    ],
    glance: [
      ['Generator', '32 kW, high frequency'],
      ['Table-top', 'Four-way floating']
    ],
    uses: ['Veterinary clinics', 'Veterinary hospitals']
  },

  'minimal-vet': {
    tagline: 'Compact Sedecal veterinary X-ray system for tight spaces, with a 140 cm table and a removable portable X-ray unit.',
    summary: [
      'Minimal Vet is a compact Sedecal system for clinics with limited room. The X-ray generator and detector tray move along the table, so a patient can be imaged from head to tail without being repositioned, and the head allows oblique projections.',
      'The X-ray unit can be removed and used outside the clinic. An optional digital upgrade kit adds a 43 x 43 cm detector, workstation, imaging software and diagnostic monitor. The Dual Vet X-MTF variant has a head that detaches from the stand for use away from the clinic.'
    ],
    features: [
      'Table-top is 140 cm long, designed for clinics with limited space',
      'Built-in APR with 20 pre-set techniques, adjustable for each body part',
      'Display rotates to suit the unit’s orientation when used in the field',
      'One-handed hand switch for collimator light and exposure',
      'Quiet mechanical brakes for a calmer exam',
      'Optional digital upgrade kit with a 43 x 43 cm CsI detector'
    ],
    glance: [
      ['Output power', '8 kW (5 kW version also listed)'],
      ['Tube voltage', '40 to 125 kVp'],
      ['Tube current', '5 to 100 mA'],
      ['Exposure time', '0.001 to 10 s'],
      ['Range of mAs', '0.1 to 250 mAs'],
      ['Table-top length', '140 cm'],
      ['Mains supply (8 kW)', 'Single phase, 220 to 240 V']
    ],
    uses: ['Small veterinary clinics', 'Clinic and field imaging', 'Film or digital workflows']
  },

  'spl-hf-vet-portable-head': {
    tagline: 'Sedecal portable high-frequency X-ray head that runs from a standard 10 A mains socket.',
    summary: [
      'The SPL-HF-VET is a mains-powered portable X-ray head from Sedecal for veterinary use. The 5 kW version runs from a standard 10 A socket, and the complete package weighs 15 kg.',
      'An 8 kW version is available for use with Sedecal table systems.'
    ],
    features: [
      'Mains powered from a standard 10 A socket (5 kW version)',
      'Package weight of 15 kg',
      '8 kW version for use with Sedecal table systems'
    ],
    glance: [
      ['Output power', '5 kW (8 kW with Sedecal tables)'],
      ['Mains supply', 'Standard 10 A socket (5 kW)'],
      ['Package weight', '15 kg']
    ],
    uses: ['Portable and field imaging', 'Use with Sedecal tables']
  },

  'siui-battery-xray-generator': {
    tagline: 'SIUI battery-powered veterinary X-ray generator for imaging in the field, in 2 kW, 3.2 kW and 5 kW versions.',
    summary: [
      'SIUI’s portable veterinary generator runs on a detachable battery, so imaging is not tied to a mains socket. The SR-8100(S) Vet, SR-8210(S) Vet and SR-8230(S) Vet offer 2.0 kW, 3.2 kW and 5 kW outputs respectively.',
      'It pairs with an Agfa Duraline XD14 DR detector and a laptop for a wireless set-up, and exposures can be controlled from an app over Wi-Fi.'
    ],
    features: [
      'One full charge covers over 200 exposures at full power, or over 400 at average power',
      'Detachable battery; normal exposure remains available below 20% charge',
      'Compact, splash-proof design for use in different environments',
      'Exposure control through an app over Wi-Fi',
      'USB system update and prompt codes that indicate system status',
      'Optional stands'
    ],
    glance: [
      ['Models and output', 'SR-8100(S) 2.0 kW; SR-8210(S) 3.2 kW; SR-8230(S) 5 kW'],
      ['Tube voltage', '40 to 100 kV (2.0 kW); 40 to 125 kV (3.2 and 5 kW)'],
      ['mAs range', '0.4 to 50 (2.0 kW); 0.4 to 200 (3.2 and 5 kW)'],
      ['Tube current', '20/25 mA; 10 to 80 mA; 10 to 100 mA (by model)']
    ],
    uses: ['Field and mobile imaging', 'Wireless set-up with a DR detector and laptop']
  },

  'vetus-e3': {
    tagline: 'Mindray Vetus E3 veterinary diagnostic ultrasound system with touch-sensitive gain control and automatic measurement tools.',
    summary: [
      'The Vetus E3 is a Mindray veterinary diagnostic ultrasound system. A touch-sensitive gain button and a TGC control built into the panel are designed to make image adjustment simple.',
      'Automatic tools help with measurements and vascular imaging, and the system offers several connectivity options and quick probe connection and switching.'
    ],
    features: [
      'Touch-sensitive gain adjustment button',
      'TGC integrated into the control panel',
      'Smart Calc traces a lesion boundary and provides multiple measurements',
      'Auto Calc returns measurements for a full spectrum series in one click',
      'Smart Track optimises Colour, Power and PW with one touch',
      'Quick probe connection and switching'
    ],
    glance: [],
    uses: ['Veterinary diagnostic ultrasound']
  },

  'vetus-e5': {
    tagline: 'Mindray Vetus E5 veterinary ultrasound with HR Flow, elastography, contrast imaging and an easy-clean protective panel.',
    summary: [
      'The Vetus E5 is a Mindray veterinary diagnostic ultrasound system with a touch-sensitive gain control and a control panel made to resist water, dust and hair, so it is easier to clean and disinfect.',
      'It includes imaging tools such as HR Flow, Natural Touch Elastography and contrast imaging, along with customisable scanning protocols and report templates.'
    ],
    features: [
      'HR Flow improves visualisation of micro-vascular and complex flow in Colour and Power Doppler',
      'Smart HRI gives a quantitative assessment of liver steatosis from the 2D image',
      'Natural Touch Elastography and contrast imaging',
      'iClear reduces speckle noise; iTouch optimises the image with one click',
      'iWorks animal-specific protocols and iReport customisable report templates',
      'Waterproof, dustproof and hair-resistant control panel'
    ],
    glance: [],
    uses: ['General veterinary ultrasound', 'Vascular imaging']
  },

  'vetus-e7': {
    tagline: 'Mindray Vetus E7 veterinary diagnostic ultrasound system from the Vetus range.',
    summary: [
      'The Vetus E7 is part of Mindray’s Vetus range of veterinary diagnostic ultrasound systems. Contact Cass Medical for details of its configuration and probe options.'
    ],
    features: [],
    glance: [],
    uses: []
  },

  'vetus-m11': {
    tagline: 'Mindray Vetus M11 veterinary diagnostic ultrasound system from the Vetus range.',
    summary: [
      'The Vetus M11 is part of Mindray’s Vetus range of veterinary diagnostic ultrasound systems. Contact Cass Medical for details of its configuration and probe options.'
    ],
    features: [],
    glance: [],
    uses: []
  },

  'vetus-50': {
    tagline: 'Mindray Vetus 50 veterinary ultrasound on the ZST+ platform, with built-in learning tools for newer scanners.',
    summary: [
      'The Vetus 50 is built on Mindray’s ZST+ platform, which processes channel data rather than relying on conventional beam-forming, and uses ComboWave transducers with 3T technology.',
      'It includes professional functions such as Natural Touch Elastography, Tissue Doppler Imaging and HD Scope, plus a set of learning tools, including iScanHelper with 100+ standard images, probe-position videos and anatomical diagrams.'
    ],
    features: [
      'ComboWave transducers with 3T technology',
      'Natural Touch Elastography for soft-tissue stiffness assessment',
      'Tissue Doppler Imaging in four modes: TVI, TVM, TVD and TEI',
      'iWorks standardised protocols place annotations and body marks automatically',
      'iMeasure flags values outside predefined ranges',
      'iLight, anti-splash control panel and large storage space'
    ],
    glance: [
      ['Main screen', '21.5 in'],
      ['Touch screen', '13.3 in, angle adjustable'],
      ['Operating noise', '26 dB']
    ],
    uses: ['Cardiac and abdominal scanning', 'Training and learning']
  },

  'vetus-80': {
    tagline: 'Mindray Vetus 80 veterinary ultrasound with contrast imaging, single crystal probes and exotic species presets.',
    summary: [
      'The Vetus 80 is built on Mindray’s ZST+ platform. It adds UWN+ contrast imaging, Natural Touch Elastography, Glazing Flow and dedicated cardiology tools such as LVO, tissue tracking quantitative analysis and TDI QA.',
      'The SC5-1Ns and SP5-1Ns single crystal probes are intended for abdominal and cardiac scans in large animals. Exotic pet presets and an L16-4Hs hockey stick probe support small species such as guinea pigs, mice, lizards and turtles.'
    ],
    features: [
      'UWN+ contrast imaging, including LVO and quantitative analysis',
      'TDI QA analyses up to 8 myocardial regions at once',
      'HD Scope improves detail and contrast in a selected area',
      'iCompare shows DR, CT and ultrasound images on one screen',
      'iVocal voice control, iWorks protocols and iStation animal data management',
      'Built-in battery for cage-side examinations'
    ],
    glance: [
      ['Main screen', '23.8 in HD'],
      ['Touch screen', '15.6 in'],
      ['Minimum height', '0.76 m'],
      ['Storage height', 'Under 1 m'],
      ['Operating noise', '26 dB']
    ],
    uses: ['Cardiology', 'Abdominal imaging', 'Large animals', 'Exotic species']
  },

  'z60-vet': {
    tagline: 'Mindray Z60 Vet portable colour Doppler ultrasound for companion and large animals, with 1.5 hours of battery scanning.',
    summary: [
      'The Z60 Vet is a portable colour Doppler system with an integrated design and a 15 inch HD monitor. It offers B, Color, PW, CW, Power, M and Free Xros M modes and supports micro-convex, linear, convex, phased array and endocavity transducers.',
      'Veterinary exam packages cover measurements, comments, reports and body marks for canines, felines, equines, bovines, ovines and more. It can be packed into a hand-carried bag.'
    ],
    features: [
      'Cardiac tools: PW/CW auto trace, Color M, Tissue Doppler Imaging and an ECG module',
      'Auto IMT measurement of intima-media thickness',
      'iTouch one-touch image optimisation and iZoom full-screen expansion',
      'User-defined keys for personalised operation',
      'Water-proof cover for the keyboard and a backlit control panel',
      'Fits in a hand-carried bag'
    ],
    glance: [
      ['Monitor', '15 in HD, tilts 60 degrees'],
      ['Battery', '1.5 h uninterrupted scanning'],
      ['Scanning modes', 'B, Color, PW, CW, Power, M, Free Xros M']
    ],
    uses: ['Companion animals', 'Large animals', 'Cardiac, abdominal and reproductive scanning']
  },

  'eco3-expert-vet': {
    tagline: 'Chison Eco3 Expert Vet, a compact black-and-white ultrasound with Doppler for field work and practices new to ultrasound.',
    summary: [
      'The Eco3 Expert Vet is a compact black-and-white ultrasound unit with Doppler. A range of probes is available for field work.',
      'It suits sites that are new to ultrasound.'
    ],
    features: [
      'Black-and-white imaging with Doppler',
      'Compact unit',
      'Range of probes for field work'
    ],
    glance: [],
    uses: ['Field work', 'Practices new to ultrasound']
  },

  'duraline-xd-14-dr': {
    tagline: 'Agfa Dura-line XD 14 wireless DR detector with a 36 x 43 cm field of view, caesium iodide scintillator and IP67 rating.',
    summary: [
      'The Dura-line XD 14 (and the XD+ 14 variant) is a wireless flat panel detector with a 14 x 17 inch field of view. It can use one or two batteries, and with two batteries it runs for 15 hours of operation (an image every 100 seconds).',
      'Images can be sent wirelessly or over wired Ethernet, and exposure synchronisation can use automatic exposure detection or an external trigger. It is part of the Agfa small animal range powered by MUSICA.'
    ],
    features: [
      'Caesium iodide scintillator',
      'Choice of one or two batteries for extended autonomy',
      'Wireless (IEEE 802.11 n/ac) or wired Gigabit Ethernet',
      'Automatic exposure detection or external line trigger',
      'IP67 rated, with a 1 m drop limit in operation',
      'Optional grids and click-on handle'
    ],
    glance: [
      ['Field of view', '36 x 43 cm (14 x 17 in)'],
      ['Pixel pitch', '140 µm'],
      ['Grayscale', '16-bit'],
      ['Spatial resolution', 'Min. 3.5 lp/mm'],
      ['Battery operation', '7.5 h (one pack); 15 h (two packs)'],
      ['Weight (XD 14)', '2.95 kg with one battery'],
      ['Image acquisition', 'Up to 3 s'],
      ['Protection', 'IP67']
    ],
    uses: ['Small animal clinics', 'Mobile and field radiography', 'Upgrading an existing X-ray system to DR']
  },

  'cr-10-x': {
    tagline: 'Agfa CR 10-X compact computed radiography digitiser, an affordable step into digital for veterinary practices.',
    summary: [
      'The CR 10-X is a compact single-slot CR digitiser from Agfa. It is designed as an easy and affordable way into digital imaging, with a robust, reliable design and fast, simple maintenance.',
      'CR systems keep a workflow similar to film and are compatible with almost all X-ray systems, so existing equipment can continue to be used. Images are processed by MUSICA.'
    ],
    features: [
      'Compact single-slot digitiser that takes up little space',
      'Streamlined design with minimal moving parts',
      'Horizontal cassette insertion helps keep dust out',
      'Compatible with almost all X-ray systems',
      'Fast and easy maintenance',
      'Powered by MUSICA image processing'
    ],
    glance: [],
    uses: ['First step into digital imaging', 'Upgrading from older equipment', 'Small animal clinics']
  },

  'musica': {
    tagline: 'Agfa’s MUSICA image processing automatically optimises each radiograph for veterinary CR and DR systems.',
    summary: [
      'MUSICA analyses the characteristics of each raw image and optimises the processing parameters, independent of body part or dose deviation. Calibration and processing are fully automated, so no technical expertise is needed to get consistent results.',
      'It runs on the MUSICA workstation, which has a user interface that is the same for CR and DR and supports veterinary DICOM attributes, DICOM archiving and PACS connectivity.'
    ],
    features: [
      'Automatic analysis and optimisation of each image',
      'Works independent of body part or dose deviation',
      'Fully automated calibration and processing',
      'Same workstation interface for CR and DR',
      'Supports veterinary DICOM attributes, DICOM archiving and PACS connectivity'
    ],
    glance: [],
    uses: ['Small animal clinics', 'Equine specialists', 'Zoos']
  },

  'myvet-ray-w': {
    tagline: 'Wall-mounted intra-oral veterinary X-ray with a 2.5 kg carbon nanotube tube head and 0.4 mm focal spot.',
    summary: [
      'The MyVet Ray W is a wall-mounted dental X-ray unit that uses carbon nanotube (CNT) technology to keep the tube head light. A counterbalanced arm and smooth joint allow stable positioning, and a single Smart Dial holds all settings.',
      'Smart angulation compensation adjusts exposure automatically when the tube head is angled to reach difficult areas such as the rostral maxilla or mandible. It supports incisors, canines, premolars and molars.'
    ],
    features: [
      'Carbon nanotube tube with a 0.4 mm focal spot',
      'Tube head weighs 2.5 kg (5.6 lb)',
      'Smart angulation adjusts exposure for the angle of the tube head',
      'Smart Dial puts every setting on one control',
      'Counterbalanced, non-drifting arm',
      'Arm lengths of 450, 600 or 900 mm'
    ],
    glance: [
      ['Focal spot', '0.4 mm'],
      ['Tube voltage', '65 kV'],
      ['Current', '3.0 mA'],
      ['Exposure time', '0.05 to 0.5 s (0.01 s steps)'],
      ['Source to skin distance', 'Min. 200 mm'],
      ['X-ray field', '60 mm round'],
      ['Arm lengths', '450, 600 or 900 mm'],
      ['Accessory', 'Remote exposure switch']
    ],
    uses: ['Veterinary dental radiography', 'Fixed dental imaging rooms']
  },

  'ezray-vet-cart': {
    tagline: 'Mobile intra-oral veterinary X-ray cart with a carbon nanotube tube head, laptop tray and locking wheels.',
    summary: [
      'The EzRay Vet Cart mounts a lightweight carbon nanotube tube head on a wheeled cart, so dental imaging can move between treatment areas. The cart has a laptop tray, a sensor holder with cable management and large locking wheels.',
      'It has the same Smart Dial and smart angulation exposure compensation as the other EzRay models, and a 0.4 mm focal spot.'
    ],
    features: [
      'Tube head weighs 2.5 kg (5.6 lb) for one-handed use',
      'Laptop tray supports up to a 17 inch laptop',
      'I/O sensor clip for sensor holding and cable management',
      'Large locking caster wheels with a counterbalanced base',
      'Smart angulation adjusts exposure for the tube head angle',
      'Smart Dial puts every setting on one control'
    ],
    glance: [
      ['Focal spot', '0.4 mm'],
      ['Tube voltage', '65 kV'],
      ['Current', '3.0 mA'],
      ['Exposure time', '0.05 to 0.5 s (0.01 s steps)'],
      ['Source to skin distance', 'Min. 200 mm'],
      ['Weight', 'Approximately 57 kg'],
      ['Accessory', 'Remote exposure switch']
    ],
    uses: ['Veterinary dental radiography', 'Moving between rooms in a clinic']
  },

  'ezray-air': {
    tagline: 'Lightweight portable intra-oral X-ray source for animals that cannot be brought into a clinic, such as in zoos and wildlife centres.',
    summary: [
      'The EzRay Air is a hand-held intra-oral X-ray source that uses carbon nanotube technology to keep the head small and light. It is designed for animals that cannot be brought into a clinic, for example in zoos and wildlife centres.',
      'It weighs about 1.8 kg with the back-scatter shield and has a replaceable battery, a neck or wrist strap to guard against drops, and double shielding to limit operator exposure. All settings are on one Smart Dial for one-handed use.'
    ],
    features: [
      'Carbon nanotube tube with a 0.4 mm focal spot',
      'Ultra-lightweight tube head for stable one-handed operation',
      'Double shielding against internal leakage and external back-scatter',
      'Neck or wrist strap helps prevent accidental drops',
      'Smart angulation adjusts exposure for the tube head angle',
      'Smart Dial puts every setting on one control'
    ],
    glance: [
      ['Focal spot', '0.4 mm'],
      ['Tube voltage', '65 kV'],
      ['Current', '2.5 mA'],
      ['Exposure time', '0.05 to 0.5 s (0.01 s steps)'],
      ['Source to skin distance', 'Min. 200 mm'],
      ['Weight', 'Approximately 1.8 kg with back-scatter shield'],
      ['Battery', 'Replaceable']
    ],
    uses: ['Zoos and wildlife centres', 'Animals that cannot be brought into a clinic']
  },

  'ezsensor': {
    tagline: 'EzSensor Vet intra-oral CMOS sensors in three sizes, 4.8 mm thin, IP68 rated and connected by direct USB.',
    summary: [
      'EzSensor Vet is a family of intra-oral CMOS sensors in sizes 1.0, 1.5 and 2.0 to suit different mouth sizes. The housing is made of duralumin and the sensor is only 4.8 mm thick, with rounded edges to reduce pressure on the oral mucosa.',
      'It connects directly by USB with a strain-relief fibre-optic cable. It pairs with MyVet Dent acquisition software, which includes image comparison and FMX views, and works on a Windows PC or laptop.'
    ],
    features: [
      'Three sizes (1.0, 1.5 and 2.0) for different animal mouth sizes',
      'Slim 4.8 mm design with rounded corners and an anti-slip finish',
      'IP68 protection against dust and water',
      'Direct USB connection (USB 2.0) for fast image transfer',
      'Duralumin housing with a reinforced, flexible fibre-optic cable',
      'MyVet Dent software with side-by-side image comparison and FMX view'
    ],
    glance: [
      ['Sensor sizes', '1.0, 1.5 and 2.0'],
      ['Active area', '20 x 30, 24 x 33 and 26 x 36 mm'],
      ['Thickness', '4.8 mm'],
      ['Protection', 'IP68'],
      ['Interface', 'Direct USB (USB 2.0)'],
      ['Energy range', '55 to 70 kVp']
    ],
    uses: ['Veterinary dental radiography', 'Use with Windows PCs and laptops']
  }
};

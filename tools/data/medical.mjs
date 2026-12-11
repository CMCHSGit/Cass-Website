export default {
  'agfa-enterprise-imaging': {
    tagline: 'A task-based radiology platform from Agfa HealthCare that brings viewing, reporting and collaboration into one interface.',
    summary: [
      'Agfa Enterprise Imaging for Radiologists is a unified imaging platform that combines PACS, reporting, advanced image processing and integration of clinical information. It is organised around the tasks a radiologist actually performs, keeps track of priorities and hospital-defined rules, and lets you pick up where you left off after an interruption.',
      'It is part of Agfa HealthCare’s Enterprise Imaging approach: one patient imaging record across the enterprise, standards-based interoperability with external health IT, and a design that scales from small to large organisations.'
    ],
    features: [
      'Task-based workflow that tracks priorities and embeds hospital-defined rules',
      'Flexible display protocols with 2D, MIP, MPR, CPR and 3D renderers',
      'Specialty tools for mammography (including tomosynthesis), cardiology, ultrasound and nuclear medicine',
      'Reporting with text macros, voice commands, digital dictation or speech recognition',
      'Chat, sharing and conference tools for multidisciplinary meetings and tumour boards',
      'Mobile client to view studies and create, edit and approve reports remotely',
      'Flag, tag and anonymise cases for teaching and research'
    ],
    glance: [
      ['Maker', 'Agfa HealthCare'],
      ['Platform', 'PACS, reporting and advanced image processing']
    ],
    uses: ['Radiology departments', 'Mammography and tomosynthesis reading', 'Teaching hospitals', 'Multidisciplinary meetings']
  },

  'agfa-ei-vna': {
    tagline: 'An enterprise archive for DICOM and non-DICOM imaging data that consolidates images from many systems into one repository.',
    summary: [
      'Agfa Enterprise Imaging VNA brings imaging data from multiple systems, departments, facilities and vendors into a single clinical data foundation. It stores and returns DICOM and non-DICOM content in its native format, from the latest chest X-ray to a smartphone photograph or an ECG.',
      'It follows DICOM, HL7 and the IHE framework, works with storage systems that use industry-standard interfaces, and includes information lifecycle tools for data retention. Images are viewed through the Enterprise Imaging XERO Viewer.'
    ],
    features: [
      'Stores any file format, including JPEG, PNG, BMP, TIFF, ECGs and other multimedia',
      'Works with any storage system that uses industry-standard interfaces',
      'Capacity can be added without disruption or downtime',
      'Dual-site mirrored configuration with automated failover and reconciliation',
      'Graphical rules engine for data retention policies based on study metadata',
      'IHE Audit Trail and Node Authentication (ATNA) repository for security audit records',
      'Option to hold primary and disaster recovery archives in the cloud'
    ],
    glance: [
      ['Standards', 'DICOM, HL7 and the IHE framework'],
      ['Content', 'DICOM and non-DICOM'],
      ['Monitoring', 'GRIP Monitoring service with over 50 healthchecks'],
      ['Deployment', 'On-premises or cloud (SaaS)']
    ],
    uses: ['Multi-site hospital groups', 'Consolidating several PACS archives', 'Sharing images across departments', 'Long-term imaging data management']
  },

  'agfa-ei-mobile-web-capture': {
    tagline: 'Capture photos and video on a phone, tablet or browser and file them straight into the patient’s record in Enterprise Imaging.',
    summary: [
      'Agfa EI Mobile & Web Capture lets clinicians, caregivers and patients upload clinically relevant images and video from mobile and web-based devices. Each upload is stored with context and metadata in a securely indexed entry in the patient’s record, rather than on a personal device.',
      'It adds images from outside the traditional image-producing departments, such as ward rounds, wound care and home visits, and makes them available in the Enterprise Imaging XERO Viewer.'
    ],
    features: [
      'HTML5 web-based interface that works on smartphones and tablets',
      'Find a patient and add images to a new order or an existing study',
      'Images captured in the tool are not stored locally on the mobile device',
      'Browser-based upload of photographs from digital cameras, for example medical photography',
      'Basic order and patient details can be created in the background for a new procedure',
      'QR codes support fast image sharing with referring physicians or patients'
    ],
    glance: [],
    uses: ['Wound care and home-care follow-up', 'Ward rounds', 'Medical photography', 'Emergency department pre-arrival images']
  },

  'xero-universal-viewer': {
    tagline: 'A zero-footprint web viewer giving clinicians and referrers secure access to images and reports from many sources in one view.',
    summary: [
      'XERO Universal Viewer shows patient images and reports in a standard web browser with no software to install. Image processing is done on the server, so the browser only has to display the result, and the viewer also works on mobile devices.',
      'It brings together images from multiple imaging managers, including Agfa and validated third-party PACS and VNA systems, so referring physicians inside and outside the facility see the patient’s history in a single place. Remote consultants can work from home on a mid-range laptop with a simple VPN and broadband.'
    ],
    features: [
      'Runs in popular browsers and operating systems with no software download',
      'Combines images from multiple DICOM and WADO sources in one consolidated view',
      'Interactive patient timeline with thumbnails and side-by-side comparison',
      'Reference-quality images or Full Fidelity View diagnostic quality for DX, CT, MRI and US',
      'Mobile interface with swipe gestures, plus QR codes for sharing images',
      'Capture and upload DICOM and non-DICOM objects from a mobile device or desktop',
      'Cine, 3D/MIP/MPR, orthopaedic angle and ultrasound caliper tools through XERO Xtend'
    ],
    glance: [
      ['Access', 'Web browser, zero footprint'],
      ['Image quality', 'Reference quality or Full Fidelity View']
    ],
    uses: ['Referring physicians inside and outside the facility', 'Remote consultants and reporting from home', 'Multi-site hospital networks', 'Mobile and low-bandwidth viewing']
  },

  'xero-portal': {
    tagline: 'A web portal for securely sharing medical images and reports with patients and referring physicians outside the hospital.',
    summary: [
      'XERO Portal gives patients and referring physicians web access to images and reports from any web-enabled device, so staff spend less time burning discs. Accounts are created automatically from the hospital system, and users are notified by email when their results are ready.',
      'Patients can share a study with another doctor or a relative for a chosen length of time, and can see who has accessed their images and when. IT administrators keep central control through integration with Enterprise Imaging and the hospital information system.'
    ],
    features: [
      'Patient accounts created automatically at the first imaging visit, with an email invitation',
      'Patients can share studies by email with a set expiry and a separately sent PIN',
      'Access log lets patients see who has viewed their images and when',
      'Referring physicians are notified by email and by default see only studies they ordered',
      'Secure authentication, audit trail, one-time passwords and optional 2-factor authentication',
      'Screen layout can carry your organisation’s logo, colours and background images',
      'Administrators manage email templates, password policy and the disclaimer text'
    ],
    glance: [],
    uses: ['Patient access to their own images and reports', 'Referring physician results delivery', 'Second opinions and image sharing']
  },

  'dx-d-100-plus': {
    tagline: 'A fully motorised, wireless mobile DR system from Agfa for single-operator bedside imaging in ICU, emergency and theatre.',
    summary: [
      'The Agfa DX-D 100+ is a compact, heavy-duty mobile X-ray system with a cable-free detector panel. It can be moved and operated by one person, and the absence of a trailing cable supports infection control in areas such as the ICU, paediatrics and neonatal units.',
      'It is driven from the NX acquisition workstation with built-in MUSICA image processing, and exposure settings for the selected exam are passed automatically to the generator. Images go to PACS or an imager in DICOM format over Wi-Fi or a wired network.'
    ],
    features: [
      'Generator power of up to 50 kW, stated as true effective power rather than a peak value',
      'Cable-free wireless detector with a choice of CsI or GOS technology',
      'FreeView telescopic arm and collapsible column keep the view ahead unobstructed',
      'Secondary controls on the arm refine positioning without returning to the console',
      'Split battery set charges from a standard power socket and can be used while charging',
      'NX acquisition workstation with integrated touch screen and MUSICA processing',
      'Remote control and handheld switches let the operator stay close to the patient'
    ],
    glance: [
      ['Generator power', 'Up to 50 kW'],
      ['Thorax exams per charge', 'Up to 200'],
      ['Images stored on system', 'Up to 4000'],
      ['Detector options', 'CsI or GOS']
    ],
    uses: ['ICU', 'Emergency department', 'Operating theatre', 'Paediatric and neonatal bedside imaging']
  },

  'dr-100s': {
    tagline: 'A narrow, light, motorised mobile DR unit with a powerful generator, built for bedside imaging across the hospital.',
    summary: [
      'The Agfa DR 100s combines a narrow width and light weight with a powerful generator and MUSICA image processing. It is designed to be pushed to the emergency room, the ICU and the patient’s bedside, where it supports adult, paediatric and neonatal imaging of the chest, abdomen and skeleton, as well as long-leg and full-spine stitching.',
      'The MUSICA acquisition workstation adds exposure parameters automatically, and previews and tools sit on a 22-inch touch monitor that tilts for glare-free viewing.'
    ],
    features: [
      '22-inch widescreen touch monitor for previews and MUSICA tools',
      '10-inch tube-head display for checking and adjusting at the patient’s side',
      'FreeView telescopic column and a height-adjustable drive handle',
      'Front bumper sensors stop the unit automatically when an obstacle is detected',
      'ZeroForce technology for near-effortless movement of the tube-head on three axes',
      'Wi-Fi access to RIS and PACS at the bedside',
      'Anti-theft locking for detectors and remote control, plus a Bluetooth remote exposure switch'
    ],
    glance: [
      ['Touch monitor', '22 inch, tiltable'],
      ['Tube-head display', '10 inch'],
      ['Detector technology', 'CsI']
    ],
    uses: ['Emergency department', 'ICU', 'Ward and bedside imaging', 'Paediatric and neonatal imaging']
  },

  'dr-400': {
    tagline: 'A floor-mounted DR room that lets community hospitals and private practices move from film to CR to DR at their own pace.',
    summary: [
      'The Agfa DR 400 is a floor-mounted radiography system made up of a table with an integral floor guide rail and a wallstand. It needs little room preparation, takes up about 4 x 2 m, and is operated by a single person.',
      'It can start as a CR-based solution, grow into a single-detector DR system, and extend to a multi-detector DR system. MUSICA image processing is included, and SmartRotate, part of Agfa’s SmartXR portfolio, uses AI to present images correctly oriented and ready to view.'
    ],
    features: [
      'Scalable from CR-based, to single-detector DR, to multi-detector DR',
      'Fixed, tethered or wireless CsI detectors, and any Agfa CR digitizer can be added',
      'Motorised vertical tracking of the tubehead follows the bucky height',
      '10-inch multifunctional tubehead display with image preview and radiographic parameters',
      'Automatic cassette-size sensor in the rotating bucky controls the automatic collimator',
      'Internal or external DAP meter options',
      'Generators from 40 kW to 80 kW, with manual or automatic collimator choices'
    ],
    glance: [
      ['Footprint', 'About 4 x 2 m'],
      ['Generator options', '40 to 80 kW'],
      ['Table patient weight', 'Up to 320 kg'],
      ['Tubehead display', '10 inch'],
      ['Operators', 'One person']
    ],
    uses: ['Community hospitals', 'Private radiology practices', 'Practices moving from film or CR to DR']
  },

  'dr-600': {
    tagline: 'A fully automated ceiling-mounted DR room for general radiography, tomosynthesis and full-leg and full-spine imaging.',
    summary: [
      'The Agfa DR 600 is a fully automated ceiling-mounted digital radiography room. It is available in single or multi-detector configurations with a CsI detector, and uses auto-positioning and auto-tracking to support the operator.',
      'The SmartXR Assistant brings together SmartAlign, SmartPositioning, SmartDose and SmartRotate, and LiveVision supports remote positioning.'
    ],
    features: [
      'SmartXR Assistant: SmartAlign, SmartPositioning, SmartDose and SmartRotate',
      'ZeroForce technology',
      'Auto-positioning and auto-tracking',
      'Single or multi-detector configurations with a CsI detector',
      'LiveVision remote positioning',
      'EasyStitch for full-leg and full-spine imaging'
    ],
    glance: [],
    uses: ['General radiography', 'Tomosynthesis', 'Full-leg and full-spine imaging']
  },

  'valory': {
    tagline: 'A modular digital radiography room with MUSICA image processing, for smaller facilities and as a back-up room in large hospitals.',
    summary: [
      'Agfa Valory is a simple, modular DR room that you configure to your budget and upgrade as you go. You choose whether to include a table, a wall stand and a stand for full-leg and full-spine examinations, and which generator size suits the room.',
      'It is intended as the main room in smaller healthcare facilities, including remote locations, and as a back-up room for large hospitals. Parts that touch the patient or radiographer are designed for quick disinfection, and the interface is built to be learned quickly.'
    ],
    features: [
      'Modular layout: with or without table, wall stand and full-leg, full-spine stand',
      'Generator choice of 40, 50, 65 or 80 kW',
      'Autotracking and autocentering to keep exams moving',
      'Removable grids in the wall stand and table bucky, supporting dose reduction in paediatric exams',
      'Wireless panels, sealed buttons and a one-piece handle bar for easier disinfection',
      'Dura-line CsI detectors with detector sharing and up to 15 hours of battery autonomy',
      'MUSICA acquisition workstation with quick previews'
    ],
    glance: [
      ['Generator options', '40, 50, 65 or 80 kW'],
      ['Table patient load', '320 kg'],
      ['Detector battery autonomy', '15 hours'],
      ['Detector drop height', '1 m']
    ],
    uses: ['Smaller and remote healthcare facilities', 'Back-up room for large hospitals', 'General radiography']
  },

  'dr14s-detector': {
    tagline: 'A lightweight, wireless, cassette-sized digital detector that brings direct digital imaging to virtually any X-ray equipment.',
    summary: [
      'The Agfa DR 14s is a cassette-sized digital detector for general radiography, extremities and special examinations. Its full-field automatic exposure detection means no electrical connection to the X-ray system is needed, so it can be used with conventional and mobile digital X-ray systems.',
      'It can be shared between Agfa DR rooms and mobile DR systems through a simple infra-red connection, and works with MUSICA image processing. The sides are sealed to keep liquid out, which makes cleaning and disinfection easier.'
    ],
    features: [
      'Full-field automatic exposure detection with no connection to the X-ray system',
      'ISO 4090 cassette size, for use in existing bucky equipment',
      'Battery autonomy of up to 8 hours, and the detector can be charged while in the bucky',
      'Choice of CsI or GOS scintillator',
      'Sealed sides for easier cleaning and disinfection',
      'Shared between DR rooms and mobile DR systems via infra-red connection',
      'DICOM connectivity to PACS and imagers'
    ],
    glance: [
      ['Outer dimensions', '383.5 x 459.5 x 15.6 mm'],
      ['Weight', '2.8 kg including battery'],
      ['Active pixel matrix', '2400 x 2880'],
      ['Grayscale', '16 bit'],
      ['Wi-Fi', 'IEEE 802.11a/b/g/n'],
      ['Wireless range', 'Up to 6 m'],
      ['Energy range', '40 to 150 kVp']
    ],
    uses: ['Mobile DR systems', 'DR rooms', 'General radiography and extremities']
  },

  'duraline-xd-14-detector': {
    tagline: 'A robust, wireless 36 x 43 cm DR flat panel detector with a caesium iodide scintillator and a choice of one or two batteries.',
    summary: [
      'The Agfa Dura-line XD 14 and XD+ 14 are wireless DR detectors with a 14 x 17 inch (36 x 43 cm) field of view and a caesium iodide scintillator. The XD+ 14 uses a different scintillator type from the XD 14.',
      'Images can be sent over Gigabit Ethernet with Power over Ethernet or over IEEE 802.11n/ac wireless. These detectors are shared across Agfa’s mobile, floor-mounted and ceiling-mounted DR systems.'
    ],
    features: [
      'Wireless detector with a 36 x 43 cm (14 x 17 inch) field of view',
      'CsI scintillator, with XD 14 and XD+ 14 using different scintillator types',
      'Choice of one or two battery packs for extended autonomy',
      'IP67 rating',
      'Automatic exposure detection or external line trigger for X-ray synchronisation',
      'Wired (PoE Gigabit Ethernet) or wireless (IEEE 802.11n/ac) image transmission',
      'Cradle charger holds up to two detectors'
    ],
    glance: [
      ['Field of view', '36 x 43 cm (14 x 17 inch)'],
      ['Pixel pitch', '140 µm'],
      ['Active array', '2560 x 3072 pixels'],
      ['Grayscale', '16 bit'],
      ['Battery operation', '7.5 h (one pack), 15 h (two packs)'],
      ['Weight (XD 14)', '2.95 kg with one battery pack'],
      ['Surface load limit', '400 kg']
    ],
    uses: ['Mobile DR systems', 'Floor-mounted DR rooms', 'Ceiling-mounted DR rooms']
  },

  'musica-acquisition-workstation': {
    tagline: 'The acquisition workstation behind Agfa’s DR and CR systems, with MUSICA image processing and one touch-enabled interface.',
    summary: [
      'The MUSICA acquisition workstation (called the MUSICA Nerve Center in Agfa literature) gives technologists one interface for DR and CR general radiography, fluoroscopy, mammography, full-leg and full-spine, and tomosynthesis. A hybrid touchscreen and mouse handles quick tasks and precision tools alike.',
      'It applies MUSICA image processing automatically, links exam presets to RIS protocols, and includes quality assurance tools for exposure index, dose area product and reject analysis. It is shared across Agfa’s mobile, floor-mounted and ceiling-mounted DR systems.'
    ],
    features: [
      'Touch-enabled interface with fast previews and a large number of exam presets',
      'Exam types can be predefined and linked to RIS protocols',
      'Dedicated protocols for static, fluoroscopy and full dynamic acquisition',
      'Full-leg and full-spine stitching for fixed and mobile DR',
      'Quality assurance based on Exposure Index and DAP standards, with reject analysis',
      'DICOM compliant and meets IHE guidelines, with support for the IHE REM dose profile',
      'Office Viewer app to show images on a network PC without a PACS'
    ],
    glance: [
      ['MUSICA versions', 'MUSICA 2, MUSICA 3 and MUSICA 3+'],
      ['Hardware', 'Fixed PC or convertible 2-in-1 laptop/tablet']
    ],
    uses: ['DR and CR general radiography rooms', 'Mobile DR', 'Full-leg and full-spine imaging', 'Dose and reject monitoring']
  },

  'te-air': {
    tagline: 'A wireless handheld ultrasound that works on its own with a mobile app or as a wireless transducer for the TE X system.',
    summary: [
      'The Mindray TE Air can be used as a standalone system with the TE Air Mobile App, or as a wireless transducer with the TE X Ultrasound System. Without a cable, it helps clinicians work in tight spaces and on the go, including outside the hospital.',
      'The app is designed for one-hand operation, includes on-board patient data management and connects with PACS. The TE Air is built to withstand complete immersion in compatible disinfectants.'
    ],
    features: [
      'Modes: B-mode, M-mode, Colour Doppler, Power Doppler, PW and Tissue Doppler Imaging',
      'Presets for cardiac, abdomen, lung, TCI, emergency medicine, FAST, AAA, bladder, OB/GYN and vascular',
      'IP68 waterproof and dustproof design',
      'Air Capsule protective case doubles as a portable charger',
      'Fast charging and a magnetic charging cable',
      'Mobile app with one-hand operation and PACS connectivity'
    ],
    glance: [
      ['Scanning time', 'Over 60 minutes'],
      ['Protection', 'IP68'],
      ['Air Capsule recharges', 'Up to three']
    ],
    uses: ['Emergency room', 'Critical care', 'Emergency medical evacuation', 'Bedside and out-of-hospital scanning']
  },

  'te5': {
    tagline: 'A touch-screen ultrasound system on a slim cart, with needle guidance tools and a wide transducer range.',
    summary: [
      'The Mindray TE5 is a point-of-care ultrasound system with an intuitive touch-enabled design. Its slim profile and small-footprint cart make it easy to move from room to room for scanning at the bedside, and wall or tabletop mounting is also available.',
      'The seamless touch screen and auto-lock feature help with cleaning and disinfection, even during exams, and gesture controls can be programmed by the user.'
    ],
    features: [
      'eSpacial Navi 4D magnetic needle navigation, used with the L11-3VNs transducer',
      'iNeedle+ detects needle angle automatically on linear and convex transducers',
      'iVocal voice control for hands-free scanning in sterile environments',
      'Transducer range from 1 MHz to a 20 MHz ultra-high frequency transducer',
      'Dual comparison shows two real-time images, or a live and a stored image, side by side',
      '15-inch anti-glare touch screen, built-in battery and Wi-Fi'
    ],
    glance: [
      ['Touch screen', '15 inch'],
      ['Transducer range', '1 to 20 MHz'],
      ['Internal storage', '120 GB solid state drive'],
      ['Prospective storage', 'Up to 8 minutes']
    ],
    uses: ['Emergency medicine', 'Critical care', 'Anaesthesia', 'Musculoskeletal and venous access']
  },

  'te7': {
    tagline: 'A touch-enabled ultrasound system for anaesthesia, critical care and emergency medicine, with fluid management and needling tools.',
    summary: [
      'The Mindray TE7 is designed for anaesthesia, critical care and emergency applications, with smart fluid management tools, a safe needling toolkit, a complete disinfection solution and a full suite of transducers. Its gesture-enabled screen replaces a complicated keyboard, and works with gloves on.',
      'Mindray’s eGateway connects the system to the hospital network so patients can be admitted, and exam information, images and reports sent to the EMR from the bedside.'
    ],
    features: [
      'Smart IVC, Smart VTI and Smart B-line tools for fluid management',
      'eSpacial Navi magnetic navigation for out-of-plane needle procedures',
      'iNeedle for in-plane needle visualisation on linear and convex transducers',
      'Seamless, non-porous touch screen with a 10-second lock for cleaning during exams',
      'Convex, linear, phased array, endocavity, intraoperative and TEE transducers',
      'Mounts on a cart, desktop stand or wall, with a retractable power cable and built-in battery'
    ],
    glance: [
      ['Transducer frequency', 'Up to 20 MHz'],
      ['Screen lock for cleaning', '10 seconds']
    ],
    uses: ['Anaesthesia and pain management', 'Critical care', 'Emergency medicine', 'Musculoskeletal examinations']
  },

  'te9': {
    tagline: 'A large-screen ultrasound system for anaesthesia, emergency and critical care, with smart tools and theatre-level disinfection.',
    summary: [
      'The Mindray TE9 is designed to expand imaging capability in anaesthesia, emergency and critical care environments. A 21.5-inch high-definition touchscreen gives a clear view from anywhere in the exam room.',
      'Smart tools such as Smart IVC, Smart VTI, Smart B-Line, Auto GA and Smart FHR OB1 support efficient, reproducible exams, and eGateway connects the system to the hospital network and EPR.'
    ],
    features: [
      '21.5-inch high-definition touchscreen',
      'eSpacial Navi 4D magnetic needle navigation and iNeedle visualisation',
      'Auto GA identifies the gastric antrum edge and calculates its area with a single tap',
      'Seamless, non-porous screen that auto-locks for 10 seconds during cleaning',
      'Z-tracking links each transducer used to the patient’s record for disinfection tracing',
      'Built-in battery, retractable cord, iVocal voice command and Wi-Fi'
    ],
    glance: [
      ['Screen', '21.5 inch HD'],
      ['Transducer connectors', 'Three'],
      ['Battery', 'Up to two hours of continuous scanning'],
      ['Screen auto-lock', '10 seconds']
    ],
    uses: ['Anaesthesia and perioperative care', 'Emergency medicine', 'Critical care']
  },

  'te-x20': {
    tagline: 'A point-of-care ultrasound system with a wireless transducer, wireless charging and voice control for critical care and emergency.',
    summary: [
      'The Mindray TE X20 is built on the ZST+ platform for demanding point-of-care settings. A 23.8-inch rotatable full-touch HD screen can be used in landscape or portrait, and a sealed interface helps with fluid resistance and disinfection.',
      'Its X-Link solution brings ultrasound and physiological information together, for example by overlaying ECG waves on the ultrasound image, and X-Pilot workflows follow professional society guidelines for shock, respiratory and trauma assessment.'
    ],
    features: [
      'Wireless phased array transducer (i3P) rated IP68 for immersion during disinfection',
      'Wireless charging station and wireless voice control (iVocal Plus)',
      '23.8-inch rotatable full-touch HD screen with four active transducer connectors',
      'X-Link Physio-View overlays ECG and other physiological waves on the ultrasound image',
      'X-Pilot workflows for shock (RUSH, FALLS, GDE), respiration (BLUE) and trauma (FAST, eFAST)',
      'Smart tools including AutoEF Plus, Auto DFR, Smart Echovue, Smart VTI/IVC/B-line and Smart Nerve'
    ],
    glance: [
      ['Screen', '23.8 inch rotatable full-touch HD'],
      ['Active transducer connectors', 'Four'],
      ['Wireless transducer rating', 'IP68']
    ],
    uses: ['Critical care', 'Emergency medicine', 'Anaesthesia and nerve blocks', 'Fluid management at the bedside']
  },

  'resona-r9': {
    tagline: 'A Mindray general imaging ultrasound platform, with a multi-parametric breast imaging solution in the Platinum Edition.',
    summary: [
      'The Mindray Resona R9 is part of the Resona range for general ultrasound imaging, with application-specific probes and efficient clinical tools. The Platinum Edition adds a multi-parametric breast solution aimed at breast imaging and clinical research.',
      'It includes the L15-3WU linear transducer, Ultra Micro Angiography for blood flow down to minute vessel level, comprehensive elastography, and advanced contrast-enhanced ultrasound with quantification tools.'
    ],
    features: [
      'L15-3WU linear transducer built on piezoelectric composites',
      'Ultra Micro Angiography (UMA) for visibility of blood flow at minute vessel level',
      'Strain and Sound Touch shear wave elastography, with M-Ref. E Compare in the same plane',
      'UWN+ contrast-enhanced ultrasound, with New CEUS QA time-intensity curve analysis',
      'M-Ref. C&E shows contrast and elastography in one plane',
      'Smart Breast automated classification and reporting with four-plane BI-RADS analysis'
    ],
    glance: [
      ['Breast transducer', 'L15-3WU linear']
    ],
    uses: ['Breast imaging', 'General imaging', 'Clinical research']
  },

  'm9': {
    tagline: 'A Mindray general ultrasound system from the Resona range, for general imaging with application-specific probes.',
    summary: [
      'The Mindray M9 sits in the Resona range of general ultrasound systems. The range is built around general imaging, probes matched to specific applications and efficient clinical tools.'
    ],
    features: [],
    glance: [],
    uses: ['General imaging']
  },

  'consona-n9': {
    tagline: 'A Mindray diagnostic ultrasound system for obstetrics and gynaecology, with smart scanning tools on the ZST+ platform.',
    summary: [
      'The Mindray Consona N9 is a diagnostic ultrasound system built on the ZST+ platform, which processes channel data rather than relying only on conventional beam-forming. It is designed to help users obtain diagnostic information quickly across general, cardiovascular and women’s health imaging.',
      'For obstetrics and gynaecology it offers automated tools built on Smart Scene 3D, including fetal biometrics, fetal CNS planes and follicle counting. The control panel rotates, and a built-in battery and a water and dust proof panel support day-to-day use.'
    ],
    features: [
      'Smart OB automated fetal biometrics and Smart Planes CNS for the fetal brain',
      'Smart Face removes fetal face occlusions with one button',
      'Smart FLC 2D/3D detects follicles and calculates number and volume automatically',
      'Smart Breast and Smart Thyroid based on ACR BI-RADS and TI-RADS',
      'Cardiovascular tools including Auto EF, TTQA and RIMT',
      'iScanHelper and iWorks guide scanning step by step, and Smart Vue recognises standard planes'
    ],
    glance: [
      ['Monitor', 'Up to 23.8 inch FHD'],
      ['Touch screen', 'Up to 15.6 inch']
    ],
    uses: ['Obstetrics and gynaecology', 'Women’s health', 'General imaging', 'Cardiovascular assessment']
  },

  'nuewa-r9': {
    tagline: 'Mindray’s premium ultrasound system for women’s health, covering fertility, obstetrics, gynaecology and urogynaecology.',
    summary: [
      'The Mindray Nuewa R9 is a premium ultrasound system built on the ZST+ platform for women’s healthcare. Its Ultra-Micro Angiography detects very subtle and slow flow, supporting qualitative and quantitative evaluation in areas such as the fetal brain, kidney, placenta, endometrium and ovary.',
      'The Smart Scene solution automatically identifies the organ being scanned and supports 2D and 3D acquisition, measurement and analysis, from fetal brain and spine to the endometrium, ovary, pelvic floor and anal canal.'
    ],
    features: [
      'UMA (Ultra-Micro Angiography), with 3D UMA for placenta, fetal and perifollicular flow',
      'Smart FLC for ovarian reserve assessment through follicle volume rendering and counting',
      'Smart Scene endometrium with thickness measurement and automatic coronal plane acquisition',
      '4D HyCoSy with iLive for fallopian tube patency evaluation',
      'UWN+ contrast-enhanced ultrasound and tissue-contrast mix imaging for gynaecological lesions',
      'Smart Pelvic tools for levator hiatus and anal sphincter planes',
      'Smart Fetal HR, Color STIC and fetal heart TTQA'
    ],
    glance: [],
    uses: ['Fertility and reproductive health', 'Obstetrics and prenatal ultrasound', 'Gynaecology', 'Pelvic floor and urogynaecology']
  }
};

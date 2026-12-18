export default {
  'agfa-enterprise-imaging': {
    tagline: 'A modular imaging platform from Agfa HealthCare that brings PACS, viewing, reporting and workflow tools together, delivered in the cloud, on-premises or as a hybrid.',
    summary: [
      'Agfa HealthCare Enterprise Imaging converges separate imaging systems into one standards-based platform. It can run as a managed cloud service, on your own infrastructure, or as a mix of the two, and its modular design lets an organisation add components as its needs grow.',
      'The platform serves radiology as well as cardiology, breast imaging, point-of-care ultrasound, digital pathology and medical photography. Its building blocks include a streaming client, the XERO Universal Viewer, a vendor neutral archive, AI and workflow orchestration tools, business intelligence and scheduling.'
    ],
    features: [
      'Browser-based streaming client with nothing to install on the workstation',
      'Hanging protocols that standardise image display across modalities and sites, with a protocol designer',
      'Linking and registration of current and prior studies, including external studies where connected systems allow it',
      'Lesion tracking with RECIST support, plus native MPR, MIP, 3D, PET-CT fusion and curved planar tools',
      'Reporting with embedded speech recognition, structured templates and automatic insertion of measurements',
      'RUBEE Orchestrator worklist for automated assignment and workload balancing across sites and teams',
      'RUBEE AI packages, with standards-based integration of other AI tools',
      'Cloud (SaaS), on-premises or hybrid delivery'
    ],
    glance: [
      ['Maker', 'Agfa HealthCare'],
      ['Platform', 'PACS, viewing, reporting and workflow orchestration'],
      ['Delivery', 'Cloud (SaaS), on-premises or hybrid'],
      ['Specialties', 'Radiology, cardiology, breast imaging, point-of-care ultrasound, digital pathology and medical photography']
    ],
    uses: ['Radiology departments', 'Multi-site and regional imaging networks', 'Cardiology and breast imaging reading', 'Teleradiology and shared reading', 'Teaching and research']
  },

  'agfa-ei-vna': {
    tagline: 'A vendor neutral archive that consolidates DICOM and non-DICOM imaging from many systems and sites into one managed record.',
    summary: [
      'The Agfa Enterprise Imaging VNA is the archive at the centre of the Enterprise Imaging platform. It accepts content from Agfa and third-party PACS and departmental systems, so an organisation can connect separate systems one at a time without replacing them.',
      'It organises DICOM and non-DICOM data, including photographs, video and documents in their native format, with metadata that makes studies easy to find. Storage can be on-premises or in the cloud, and information lifecycle tools manage retention and deletion. Images are viewed through the XERO Universal Viewer.'
    ],
    features: [
      'Takes imaging from Agfa and third-party PACS and departmental systems with no rip-and-replace',
      'Multimedia Gateway stores photos, video and documents in their native format alongside DICOM',
      'IHE XDS support for sharing documents and images across providers',
      'Information lifecycle management with tiered storage and automated retention and deletion rules',
      'Centralised or federated architecture to support regional and multi-site growth',
      'IHE Audit Trail and Node Authentication (ATNA) repository, plus access controls',
      'Embeds in the EHR as an Imaging Health Record, and links several VNAs and PACS as an Imaging Health Network',
      'On-premises or cloud storage, including delivery as a service on AWS'
    ],
    glance: [
      ['Standards', 'DICOM, HL7 and the IHE framework'],
      ['Content', 'DICOM and non-DICOM'],
      ['Monitoring', 'GRIP Monitoring service with over 50 healthchecks'],
      ['Deployment', 'On-premises or cloud (SaaS)']
    ],
    uses: ['Multi-site hospital groups', 'Consolidating several PACS archives', 'Sharing images across departments', 'Storing photographs, video and other non-DICOM content', 'Long-term imaging data management']
  },

  'agfa-ei-mobile-web-capture': {
    tagline: 'Browser-based capture of photographs and other non-DICOM files at the point of care, filed straight into the patient’s imaging record.',
    summary: [
      'Agfa HealthCare covers mobile and web capture within its Medical Photography solution for Enterprise Imaging. XERO Capture gives clinicians, nurses and other caregivers a simple browser interface to take or upload photographs at the point of care. Each image is converted to DICOM automatically and stored as part of the patient record.',
      'The Multimedia Gateway adds content from other digital devices, such as photos, PDFs and video, in its native format alongside DICOM studies, available independently of any single PACS. Clinicians can review a new image next to earlier ones, which suits wound care and dermatology follow-up.'
    ],
    features: [
      'Browser-based interface for capturing or uploading photographs from smartphones, tablets and other devices',
      'Captured photographs are converted to DICOM automatically',
      'Images are filed in the patient’s imaging record rather than kept on the device that took them',
      'Find a patient and add images to a new order or an existing study',
      'Multimedia Gateway brings in photos, PDFs, video and other files in their native format',
      'Side-by-side comparison with earlier images in the viewer',
      'IHE XDS support for sharing DICOM and non-DICOM content across systems and care networks'
    ],
    glance: [
      ['Capture tool', 'XERO Capture, browser based'],
      ['Output', 'Converted to DICOM and stored in the patient record'],
      ['Other content', 'Photos, PDFs and video in native format via the Multimedia Gateway']
    ],
    uses: ['Wound care and home-care follow-up', 'Dermatology photography', 'Ward rounds', 'Medical photography']
  },

  'xero-universal-viewer': {
    tagline: 'A zero-footprint web viewer that gathers a patient’s images and reports from multiple PACS and archives into one view.',
    summary: [
      'XERO Universal Viewer gives care teams one browser-based view of a patient’s images from every specialty and department. It consolidates images and reports from multiple PACS and VNAs, needs no software installed, and works on desktop and mobile devices.',
      'Image processing is done on the server and only the changing pixels are streamed to the browser, so the viewer does not need high-specification workstations or GPU hardware. Built-in chat, annotation and sharing let clinicians discuss a study in real time, and the viewer can be embedded in the EHR as the Imaging Health Record.'
    ],
    features: [
      'Runs in any standard HTML5 browser with no downloads, plug-ins or installs',
      'Federated view of images from multiple PACS, VNAs and imaging managers',
      'Side-by-side comparison of current and prior studies',
      'Chat, annotate and share tools for real-time collaboration',
      'XERO Full Fidelity views the original image data in the browser',
      'XERO Xtend adds cine, video, 3D/MIP/MPR, orthopaedic angle and ultrasound caliper tools',
      'XERO Exchange Network shares images between organisations without a central VNA',
      'Role-based secure access, and mobile capture and upload of images'
    ],
    glance: [
      ['Access', 'Web browser, zero footprint'],
      ['Sources', 'Multiple PACS, VNAs and imaging managers'],
      ['Rendering', 'Server-side streaming, no GPU needed at the workstation'],
      ['Image quality', 'Full Fidelity option; actual quality depends on the device and archived resolution']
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
    tagline: 'A motorised mobile DR unit with SmartXR support, built to be pushed from the emergency room to the ICU and the patient’s bedside.',
    summary: [
      'The Agfa DR 100s is a motorised mobile digital radiography unit that combines a narrow, light frame with a powerful generator and MUSICA image processing. It supports adult, paediatric and neonatal imaging of the chest, abdomen and skeleton, as well as full-leg and full-spine stitching.',
      'MUSICA adds exposure parameters automatically, the SmartXR Assistant helps from positioning the panel through to presenting the image ready for viewing, and Wi-Fi gives access to PACS, RIS and HIS at the bedside. Previews and tools sit on a 22-inch touch monitor that tilts for glare-free viewing.'
    ],
    features: [
      '22-inch widescreen touch monitor for previews and MUSICA tools',
      '10-inch tube-head display for checking and adjusting at the patient’s side',
      'ZeroForce technology for near-effortless movement of the tube head on three axes',
      'FreeView telescopic column and a height-adjustable drive handle',
      'Inductive charging of Dura-line XF+ detectors in the storage bin while the unit is running or plugged in',
      'Power plug placed 75 cm above the floor for easy access',
      'Wi-Fi access to RIS and PACS at the bedside',
      'Front bumper sensors stop the unit automatically when an obstacle is detected'
    ],
    glance: [
      ['Touch monitor', '22 inch, tiltable'],
      ['Tube-head display', '10 inch'],
      ['Detector technology', 'CsI (Dura-line, 15 h battery autonomy)'],
      ['Patients', 'Adult, paediatric and neonatal'],
      ['Power plug height', '75 cm above the floor']
    ],
    uses: ['Emergency department', 'ICU', 'Ward and bedside imaging', 'Paediatric and neonatal imaging']
  },

  'dr-400': {
    tagline: 'A floor-mounted DR room that lets community hospitals and private practices move from film to CR to DR at their own pace.',
    summary: [
      'The Agfa DR 400 is a floor-mounted radiography system made up of a table with an integral floor guide rail and a wallstand. It needs little room preparation, takes up about 4 x 2 m, and is operated by a single person. Configurations range from basic analogue to fully digital.',
      'It can start as a CR-based solution, grow into a single-detector DR system, and extend to a multi-detector DR system. MUSICA image processing is included, and SmartRotate, part of Agfa’s SmartXR portfolio, presents images correctly oriented and ready to view.'
    ],
    features: [
      'Scalable from CR-based, to single-detector DR, to multi-detector DR',
      'Fixed, tethered or wireless CsI detectors, and any Agfa CR digitizer can be added',
      'Motorised vertical tracking of the tubehead follows the bucky height',
      '10-inch multifunctional tubehead display with image preview and radiographic parameters',
      'Automatic cassette-size sensor in the rotating bucky controls the automatic collimator',
      'Internal or external DAP meter options',
      'Generators from 40 kW to 80 kW, with manual or automatic collimator choices',
      'Dura-line CsI detectors with detector sharing and up to 15 hours of battery autonomy'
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
      'The Agfa DR 600 is a fully automated, ceiling-mounted digital radiography room. It is available in single or multi-detector configurations with a CsI detector, and uses auto-positioning and auto-tracking to support the operator. ZeroForce technology keeps manual movements of the tube head light.',
      'The SmartXR Assistant brings together SmartAlign, SmartPositioning, SmartDose and SmartRotate. LiveVision supports positioning from a distance without radiation, and EasyStitch covers full-leg and full-spine exams for standing and recumbent patients. The room handles general radiography and digital tomosynthesis.'
    ],
    features: [
      'SmartXR Assistant: SmartAlign, SmartPositioning, SmartDose and SmartRotate',
      'ZeroForce technology for smooth, low-effort manual movement',
      'SmartGrip capacitive touch sensors on the tube-head grip',
      'Full automation with auto-positioning and auto-tracking',
      'Single or multi-detector configurations with a CsI detector',
      'LiveVision remote positioning, which also highlights patient movement for selected exams',
      'EasyStitch for full-leg and full-spine imaging, standing or recumbent',
      'Digital tomosynthesis alongside general radiography'
    ],
    glance: [
      ['Configurations', 'Single or multi-detector'],
      ['Detector', 'CsI, with 15 hours of battery autonomy (Dura-line)'],
      ['Table load capacity', 'Up to 400 kg'],
      ['Image processing', 'Latest-generation MUSICA']
    ],
    uses: ['General radiography', 'Tomosynthesis', 'Full-leg and full-spine imaging', 'High-throughput radiology departments']
  },

  'valory': {
    tagline: 'A modular digital radiography room with MUSICA image processing, for smaller facilities and as a back-up room in large hospitals.',
    summary: [
      'Agfa Valory is a simple, modular DR room that you configure to your budget and upgrade as you go. You choose whether to include a table, a wall stand and a stand for full-leg and full-spine examinations, and which generator size suits the room. It comes in a ceiling-suspended version and a floor-mounted version.',
      'It is intended as the main room in smaller healthcare facilities, including remote locations, and as a back-up room for large hospitals. Parts that touch the patient or radiographer are designed for quick disinfection, and the interface is built to be learned quickly.'
    ],
    features: [
      'Modular layout: with or without table, wall stand and full-leg, full-spine stand',
      'Ceiling-suspended or floor-mounted configuration',
      'Generator choice of 40, 50, 65 or 80 kW',
      'Autotracking, autocentering and an optional rotating bucky to keep exams moving',
      'Removable grids in the wall stand and table bucky, supporting dose reduction in paediatric exams',
      'Wireless panels, sealed buttons and a one-piece handle bar for easier disinfection',
      'Dura-line CsI detectors with detector sharing and up to 15 hours of battery autonomy',
      'MUSICA acquisition workstation, with upgrade packages for image quality, productivity, patient care and data protection'
    ],
    glance: [
      ['Versions', 'Ceiling-suspended or floor-mounted'],
      ['Generator options', '40, 50, 65 or 80 kW'],
      ['Table patient load', '320 kg'],
      ['Detector battery autonomy', '15 hours']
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
    tagline: 'A rugged, wireless 36 x 43 cm DR detector from Agfa’s Dura-line family, built to be shared between rooms and mobile units.',
    summary: [
      'The Agfa Dura-line XD 14 is a wireless DR detector with a 14 x 17 inch (36 x 43 cm) field of view and 140 µm pixels. It belongs to the Dura-line family, which also includes the XF+ and XD+ series. The family page describes the XD as the affordability choice, with a glass-based panel, standard DQE and a 90% MTF, while the XD+ adds a higher DQE.',
      'Images can be sent over Gigabit Ethernet with Power over Ethernet or over IEEE 802.11n/ac wireless. With no cables, the detector can be moved between Agfa’s mobile, floor-mounted and ceiling-mounted DR systems, including ones bought later.'
    ],
    features: [
      'Wireless detector with a 36 x 43 cm (14 x 17 inch) field of view',
      'CsI scintillator, with 90% MTF stated for the XD series',
      'Choice of one or two battery packs, with up to 15 hours of operation on two',
      'IP67 rating, 1 m drop-height resistance and a 0 to 40 °C operating range',
      'Automatic exposure detection or external line trigger for X-ray synchronisation',
      'Wired (PoE Gigabit Ethernet) or wireless (IEEE 802.11n/ac) image transmission, with three Wi-Fi antennas and a built-in hotspot',
      'WPA2-PSK wireless security',
      'Cradle charger holds up to two detectors'
    ],
    glance: [
      ['Field of view', '36 x 43 cm (14 x 17 inch)'],
      ['Pixel pitch', '140 µm'],
      ['Active array', '2560 x 3072 pixels'],
      ['Grayscale', '16 bit'],
      ['Battery operation', '7.5 h (one pack), 15 h (two packs)'],
      ['Weight (XD 14)', '2.95 kg with one battery pack'],
      ['Surface load limit', '400 kg'],
      ['Drop height', '1 m'],
      ['Operating temperature', '0 to 40 °C']
    ],
    uses: ['Mobile DR systems', 'Floor-mounted DR rooms', 'Ceiling-mounted DR rooms']
  },

  'musica-acquisition-workstation': {
    tagline: 'The acquisition workstation behind Agfa’s DR and CR systems, with MUSICA image processing and one touch-enabled interface.',
    summary: [
      'The MUSICA acquisition workstation (called the MUSICA Nerve Center in Agfa literature) gives technologists one interface for DR and CR general radiography, fluoroscopy, mammography, full-leg and full-spine, and tomosynthesis. A hybrid touchscreen and mouse handles quick tasks and precision tools alike, and it runs on Microsoft Windows.',
      'Image preview starts straight after exposure, and MUSICA sets the processing parameters automatically from the image content, so no manual window and level adjustment is needed. Exam presets link to RIS protocols, and quality assurance tools cover exposure index, dose area product and reject analysis. It is shared across Agfa’s mobile, floor-mounted and ceiling-mounted DR systems.'
    ],
    features: [
      'Hybrid touchscreen and mouse interface, with the same experience across DR, CR and R&F workstations',
      'Fast image preview after exposure, with processing set automatically',
      'Exam types can be predefined and linked to RIS protocols, with DICOM Modality Worklist',
      'Full-leg and full-spine stitching for fixed and mobile DR',
      'Quality assurance based on Exposure Index and DAP, with reject analysis and support for the IHE REM dose profile',
      'Optional Central Monitoring Station to collect dose and reject records from all workstations',
      'Security measures including Windows Authentication, Secure DICOM, disk encryption and hourly database backup',
      'Office Viewer app to show images on a network PC without a PACS'
    ],
    glance: [
      ['MUSICA versions', 'MUSICA 2, MUSICA 3 and MUSICA 3+'],
      ['Hardware', 'Fixed PC or convertible 2-in-1 laptop/tablet'],
      ['Interface', 'Hybrid touchscreen and mouse'],
      ['Operating system', 'Microsoft Windows']
    ],
    uses: ['DR and CR general radiography rooms', 'Mobile DR', 'Full-leg and full-spine imaging', 'Dose and reject monitoring']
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

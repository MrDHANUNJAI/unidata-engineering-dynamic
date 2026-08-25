import { ServiceDetail, ServiceItemCard, IndustrySector } from '../types';

export const SERVICES_LIST: ServiceItemCard[] = [
  {
    number: '01',
    title: 'Piping Design & Engineering',
    slug: 'piping-design-engineering',
    shortDescription: 'Complete piping design, 3D modelling, arrangement drawings, isometric extraction, and support design for process facilities and skid packages.',
    iconName: 'Workflow',
    keyCapabilities: ['3D Piping Modelling', 'General Arrangement Drawings', 'Isometric Extraction', 'Pipe Support Design']
  },
  {
    number: '02',
    title: 'Pipe Stress Analysis',
    slug: 'pipe-stress-analysis',
    shortDescription: 'Comprehensive static and dynamic stress analysis to verify compliance with ASME B31.3 / B31.1 and protect equipment nozzles.',
    iconName: 'Activity',
    keyCapabilities: ['Thermal Expansion & Sustained Loads', 'Nozzle Load Verification', 'Spring Hanger Selection', 'Flange Leakage Checks']
  },
  {
    number: '03',
    title: 'Hydraulic Calculations',
    slug: 'hydraulic-calculations',
    shortDescription: 'Precise line sizing, pressure drop calculations, flow velocity checks, and pump head requirements for industrial liquid and gas systems.',
    iconName: 'Droplets',
    keyCapabilities: ['Pressure Drop & Line Sizing', 'Pump Head Calculation', 'Control Valve Sizing', 'Firewater & Utility Systems']
  },
  {
    number: '04',
    title: 'Process & Surge Analysis',
    slug: 'process-surge-analysis',
    shortDescription: 'Process engineering support, P&ID review, and transient surge (water hammer) analysis for pump trips, valve closures, and ESD events.',
    iconName: 'ShieldAlert',
    keyCapabilities: ['Water Hammer Assessment', 'Pump Trip Transient Analysis', 'Surge Mitigation Solutions', 'ESD Scenario Evaluation']
  },
  {
    number: '05',
    title: 'Structural Design & Engineering',
    slug: 'structural-design-engineering',
    shortDescription: 'Integrated structural design, 3D frame modelling, lifting lug calculations, and transportation checks for skid packages and DfMA modules.',
    iconName: 'Boxes',
    keyCapabilities: ['Skid Base Frame Design', 'Lifting & Transportation Checks', 'Access Platforms & Ladders', 'Fabrication Drawing Support']
  },
  {
    number: '06',
    title: 'Finite Element Analysis (FEA)',
    slug: 'finite-element-analysis',
    shortDescription: 'Advanced FEA numerical simulation for structural strength, thermal stress, fatigue assessment, buckling, and vibration control.',
    iconName: 'Cpu',
    keyCapabilities: ['Structural & Thermal Stress', 'Fatigue & Buckling Analysis', 'Modal & Vibration Control', 'Contact & Lifting Evaluation']
  },
  {
    number: '07',
    title: 'Computational Fluid Dynamics (CFD)',
    slug: 'computational-fluid-dynamics',
    shortDescription: '3D CFD flow simulation, velocity distribution, pressure loss optimization, heat transfer, and erosion/dispersion assessments.',
    iconName: 'Wind',
    keyCapabilities: ['3D Flow & Velocity Field', 'Turbulence & Multiphase Flow', 'Erosion & Mixing Assessment', 'Cooling & Ventilation Study']
  }
];

export const SERVICES_DETAILS: Record<string, ServiceDetail> = {
  'piping-design-engineering': {
    id: 'piping-design-engineering',
    number: '01',
    slug: 'piping-design-engineering',
    title: 'Piping Design & Engineering',
    shortDescription: 'UNIDATA Engineering provides complete piping design and engineering services for process plants, skid packages, offshore modules, and industrial facilities.',
    heroHeadline: 'Reliable Piping Engineering for Industrial Systems',
    heroDescription: 'UNIDATA Engineering delivers practical, accurate, and constructible piping design solutions tailored for process facilities, modular skid packages, offshore structures, and plant utility networks.',
    overview: [
      'UNIDATA Engineering provides complete piping design and engineering services for process plants, skid packages, offshore modules, and industrial facilities.',
      'Our engineering design process integrates safety, accessibility, maintainability, fabrication efficiency, and ease of site installation at every phase.'
    ],
    capabilities: [
      'Piping layout development',
      'Skid piping design',
      'Piping 3D modelling',
      'Equipment and piping arrangement',
      'Pipe routing optimization',
      'Pipe support design and location',
      'Nozzle orientation review',
      'Piping general arrangement drawings',
      'Isometric drawing extraction',
      'Bill of materials and material take-off',
      'Site modification and as-built drawings',
      'Clash checking and model review'
    ],
    sections: [
      {
        title: 'Skid Piping 3D Modelling',
        description: 'We develop accurate 3D models for skid-mounted piping systems, ensuring proper equipment arrangement, pipe routing, support locations, accessibility, and maintainability. Our 3D modelling services help clients visualize the complete skid package before fabrication, minimizing design conflicts and reducing site rework.',
        deliverables: [
          'Skid piping 3D model',
          'Equipment layout',
          'Pipe routing model',
          'Pipe support arrangement',
          'Valve and instrument location model',
          'Clash-free model review',
          '3D snapshots and model reports'
        ]
      },
      {
        title: 'Pipe Layout & General Arrangement Drawings',
        description: 'We produce detailed engineering drawings essential for fabrication, assembly, inspection, and site integration.',
        items: [
          'Piping general arrangement drawings (GA)',
          'Plan and elevation drawings',
          'Sectional views and detail callouts',
          'Equipment and piping layout drawings',
          'Skid piping arrangement drawings',
          'Tie-in and interface drawings',
          'Construction support drawings'
        ]
      },
      {
        title: 'Pipe Support Design',
        description: 'Proper pipe support design is essential for system integrity, vibration control, thermal expansion management, and safe operation under code limits.',
        items: [
          'Pipe support location planning',
          'Standard and special pipe support design',
          'Spring support selection',
          'Guide, anchor, stopper, and rest support arrangement',
          'Support load calculation',
          'Pipe support detail drawings',
          'Support material take-off (MTO)'
        ]
      }
    ],
    deliverables: [
      'Piping 3D Model (Navisworks / CAD / STEP)',
      'Piping General Arrangement (GA) Drawings',
      'Piping Isometric Drawings with MTO',
      'Pipe Support Detail Drawings & Schedule',
      'Equipment Arrangement & Tie-in Drawings',
      'Bill of Materials (BOM / MTO)',
      'Clash Detection Audit Reports'
    ],
    codes: [
      'ASME B31.3 Process Piping',
      'ASME B31.1 Power Piping',
      'ASME B31.4 & B31.8 Pipeline Transportation',
      'API 650 / API 620 Tank Tie-ins',
      'Client & Project Engineering Specifications'
    ]
  },
  'pipe-stress-analysis': {
    id: 'pipe-stress-analysis',
    number: '02',
    slug: 'pipe-stress-analysis',
    title: 'Pipe Stress Analysis',
    shortDescription: 'Ensuring safe and code-compliant piping systems under thermal expansion, pressure, weight, dynamic, wind, and seismic loads.',
    heroHeadline: 'Ensuring Safe and Code-Compliant Piping Systems',
    heroDescription: 'UNIDATA Engineering provides comprehensive pipe stress analysis services to verify system structural integrity, prevent premature failures, and protect connected rotating equipment and pressure vessel nozzles.',
    overview: [
      'UNIDATA Engineering provides pipe stress analysis services to verify that piping systems are safe under operating, design, thermal, sustained, occasional, and dynamic loading conditions.',
      'Our analysis mitigates excessive nozzle reactions, excessive pipe displacement, flange leakage risks, and structural overstressing across high-temperature and high-pressure applications.'
    ],
    capabilities: [
      'Static pipe stress analysis',
      'Thermal expansion analysis',
      'Sustained load analysis',
      'Occasional load analysis',
      'Wind and seismic load consideration',
      'Equipment nozzle load evaluation',
      'Pump, compressor, vessel, and heat exchanger nozzle load checks',
      'Support optimization',
      'Spring hanger selection',
      'Flange leakage checking',
      'Stress report preparation'
    ],
    applicableSystems: [
      'Process piping',
      'Utility piping',
      'High-temperature piping',
      'High-pressure piping',
      'Rotating equipment piping',
      'Skid-mounted piping',
      'Offshore and marine piping',
      'Pipeline and terminal piping'
    ],
    deliverables: [
      'Comprehensive Stress Analysis Report',
      'Stress Isometric Markups with Node Numbers',
      'Support Load Summary (Operating, Sustained, Occasional)',
      'Equipment Nozzle Load Evaluation Report',
      'Spring Support Datasheets & Schedules',
      'Expansion Joint / Bellow Datasheets',
      'Stress Code Compliance Summary',
      'Routing & Support Optimization Recommendations'
    ],
    codes: [
      'ASME B31.3 Process Piping Code',
      'ASME B31.1 Power Piping Code',
      'API 610 (Centrifugal Pumps Nozzle Loads)',
      'API 617 / API 618 (Compressor Nozzle Allowables)',
      'NEMA SM 23 (Steam Turbines)',
      'WRC 107 / 297 / 537 Local Stresses at Nozzles'
    ]
  },
  'hydraulic-calculations': {
    id: 'hydraulic-calculations',
    number: '03',
    slug: 'hydraulic-calculations',
    title: 'Hydraulic Calculations',
    shortDescription: 'Evaluation of flow velocity, pressure drop, line sizing, and pump head requirements for liquid, gas, and utility distribution networks.',
    heroHeadline: 'Accurate Flow and Pressure Drop Analysis',
    heroDescription: 'UNIDATA Engineering performs rigorous hydraulic calculations to ensure process efficiency, correct line sizing, optimum pump selection, and reliable fluid distribution.',
    overview: [
      'UNIDATA Engineering performs hydraulic calculations to evaluate flow performance, pressure drop, line sizing, pump requirements, and system operating conditions.',
      'Our hydraulic verification prevents fluid starvation, cavitation, excessive pressure drop, erosion velocity limits, and oversized equipment selection.'
    ],
    capabilities: [
      'Pipe sizing calculations',
      'Pressure drop calculations',
      'Flow velocity checks',
      'Pump head calculations',
      'Control valve pressure drop evaluation',
      'Line sizing verification',
      'Two-phase flow assessment where applicable',
      'Utility system hydraulic checks',
      'Firewater and cooling water system calculations',
      'Fuel, chemical, and process liquid system calculations'
    ],
    deliverables: [
      'Hydraulic Calculation Report',
      'Line Sizing & Velocity Summary Table',
      'System Pressure Drop Summary',
      'Pump Differential Head Calculation',
      'Hydraulic Pressure Profile Diagrams',
      'Equipment & Line Sizing Recommendations'
    ],
    codes: [
      'Crane Technical Paper No. 410 (Flow of Fluids)',
      'API 14E (Design and Installation of Offshore Piping Systems)',
      'NFPA 13 / 15 / 20 (Fire Protection Systems)',
      'ISO 5167 (Measurement of Fluid Flow)'
    ]
  },
  'process-surge-analysis': {
    id: 'process-surge-analysis',
    number: '04',
    slug: 'process-surge-analysis',
    title: 'Process & Surge Analysis',
    shortDescription: 'Process engineering studies and transient surge (water hammer) analysis to safeguard pipelines, pumps, and process equipment from pressure spikes.',
    heroHeadline: 'Process Engineering and Surge Protection Studies',
    heroDescription: 'UNIDATA Engineering provides process engineering support and transient surge analysis for liquid systems subject to rapid pressure fluctuations caused by pump trips, valve operations, or emergency shutdowns.',
    overview: [
      'UNIDATA Engineering provides process engineering support and surge analysis for liquid systems where transient pressure conditions may occur due to pump trip, valve closure, emergency shutdown, or rapid flow changes.',
      'Surge analysis helps protect piping systems, pumps, valves, instruments, and connected process equipment from catastrophic overpressure or vacuum collapse.'
    ],
    capabilities: [
      'Process system review',
      'Piping and instrumentation diagram (P&ID) review',
      'Line sizing and flow verification',
      'Surge analysis for liquid pipelines and piping systems',
      'Water hammer assessment',
      'Pump trip transient analysis',
      'Valve closure transient analysis',
      'Emergency shutdown (ESD) scenario evaluation',
      'Surge pressure mitigation study',
      'Surge vessel and relief device evaluation',
      'Operating case and design case analysis'
    ],
    deliverables: [
      'Process Calculation Report',
      'Transient Surge Analysis Report',
      'Transient Pressure & Flow Profile Charts',
      'Maximum & Minimum Envelope Pressure Summary',
      'Surge Mitigation & Vacuum Breaker Recommendations',
      'Valve Closure Rate & Actuator Recommendations',
      'Equipment Overpressure Protection Summary'
    ],
    codes: [
      'API 520 / 521 (Sizing, Selection, and Installation of Pressure-Relieving Devices)',
      'API 610 / 674 / 675 Transient Guidelines',
      'ASME B31.4 / B31.8 Transient Limits'
    ]
  },
  'structural-design-engineering': {
    id: 'structural-design-engineering',
    number: '05',
    slug: 'structural-design-engineering',
    title: 'Structural Design & Engineering',
    shortDescription: 'Structural base frame design, 3D steel modelling, lifting lug calculations, and transportation analysis for skid packages and modular structures.',
    heroHeadline: 'Integrated Structural Design for Skid-Mounted Packages',
    heroDescription: 'UNIDATA Engineering delivers robust structural engineering solutions for skid-mounted process modules, pump packages, chemical injection units, and modular industrial structures.',
    overview: [
      'UNIDATA Engineering provides structural design and engineering services for skid-mounted equipment packages, process skids, pump skids, metering skids, chemical injection skids, and modular systems.',
      'Our structural skid design focuses on structural strength, frame stability, lifting capability, transportation suitability, and long-term operational reliability.'
    ],
    capabilities: [
      'Structural skid 3D modelling',
      'Base frame design',
      'Equipment support structure design',
      'Pipe support structure design',
      'Access platform and ladder design',
      'Lifting lug design',
      'Transportation and lifting checks',
      'Structural member sizing',
      'Structural connection design',
      'Structural calculation report',
      'Fabrication drawing support'
    ],
    sections: [
      {
        title: 'Structural 3D Modelling & Assembly',
        description: 'We construct full 3D digital structural models integrating steel members, equipment pads, pipe supports, and access walkways with zero interface clashes.',
        items: [
          'Skid base frame model',
          'Equipment support steel model',
          'Pipe support structural steel model',
          'Platform, handrail, and access structure model',
          'Lifting arrangement & rigging model',
          'Clash checking with piping and equipment',
          'Fabrication-friendly structural arrangement'
        ]
      },
      {
        title: 'Structural Calculations & Checks',
        description: 'Rigorous structural calculations verify structural performance across operational, environmental, lifting, and transit load cases.',
        items: [
          'Operating load analysis',
          'Equipment load & dry/operating weight integration',
          'Pipe load and support reaction load integration',
          'Lifting analysis (4-point / 2-point sling rigging)',
          'Transportation load analysis (road / sea motion vectors)',
          'Wind and seismic load consideration',
          'Deflection checks & member unity ratio checks',
          'Connection design & skid base frame analysis'
        ]
      }
    ],
    deliverables: [
      'Structural Calculation Report',
      'Structural 3D Model (Tekla / CAD / STEP)',
      'Structural General Arrangement (GA) Drawings',
      'Skid Fabrication & Detail Steel Drawings',
      'Lifting Lug & Rigging Calculation Report',
      'Structural Support Load & Deflection Summary',
      'Structural Material Take-Off (MTO)'
    ],
    codes: [
      'AISC 360 (Specification for Structural Steel Buildings)',
      'Eurocode 3 (Design of Steel Structures)',
      'AWS D1.1 (Structural Welding Code - Steel)',
      'DNV-ST-E271 / 273 (2.7-1 / 2.7-3 Offshore Frames)'
    ]
  },
  'finite-element-analysis': {
    id: 'finite-element-analysis',
    number: '06',
    slug: 'finite-element-analysis',
    title: 'Finite Element Analysis (FEA)',
    shortDescription: 'Advanced numerical structural, thermal, fatigue, buckling, modal, and contact FEA simulations for critical industrial equipment.',
    heroHeadline: 'Finite Element Analysis for Engineering Confidence',
    heroDescription: 'UNIDATA Engineering provides advanced Finite Element Analysis (FEA) to evaluate complex structural components, pressure vessel connections, lifting arrangements, and specialized mechanical assemblies under severe operating conditions.',
    overview: [
      'UNIDATA Engineering utilizes high-fidelity Finite Element Analysis (FEA) techniques to evaluate complex stress distributions, mechanical deformations, and thermal gradients beyond standard code formulas.',
      'Our numerical simulations give equipment designers, fabricators, and plant managers absolute engineering confidence before committing to expensive physical prototypes or fabrication.'
    ],
    capabilities: [
      'Structural analysis (linear & non-linear)',
      'Thermal stress analysis',
      'Fatigue assessment & lifecycle evaluation',
      'Buckling analysis (linear & non-linear plastic buckling)',
      'Modal analysis & resonance checks',
      'Vibration analysis & harmonic response',
      'Contact analysis & bolt preload simulation',
      'Lifting lug & pad eye stress analysis',
      'Transportation load & dynamic impact analysis',
      'Structural design optimization'
    ],
    sections: [
      {
        title: 'FEA Capabilities & Simulation Scope',
        description: 'Our engineering team applies finite element methods to solve high-risk mechanical and structural challenges with high spatial mesh resolution.',
        items: [
          'Linear static & non-linear material stress analysis',
          'Thermal-structural coupled stress analysis',
          'Low-cycle & high-cycle fatigue assessment',
          'Eigenvalue modal frequency & harmonic response evaluation',
          'Non-linear contact surface interaction & bolt tensioning',
          'Local stress evaluation at nozzle-to-shell intersections (WRC 107/297)',
          'Lifting padeye lug stress & weld shear stress distribution'
        ]
      },
      {
        title: 'Engineering Benefits of FEA',
        description: 'Integrating FEA numerical simulation into design verification provides quantifiable engineering advantages:',
        items: [
          'Validates non-standard geometry where empirical codes do not apply',
          'Prevents catastrophic structural failure, yield, or fatigue cracking',
          'Optimizes steel member thickness, reducing fabrication weight and cost',
          'Provides clear visual stress contour plots for client review and class approvals'
        ]
      }
    ],
    deliverables: [
      'Comprehensive FEA Simulation Report',
      'Mesh Convergence Study & Boundary Condition Documentation',
      'Von Mises & Principal Stress Contour Plots',
      'Deformed Geometry & Displacement Diagrams',
      'Fatigue Life Expectancy & Damage Summary',
      'Code Compliance Summary (ASME Section VIII Div 2 / Eurocode)',
      'Engineering Design Optimization Recommendations'
    ],
    codes: [
      'ASME Section VIII Division 2 (Design by Analysis)',
      'AISC Design Guide Series for Structural Connections',
      'Eurocode 3 Part 1-5 (Plated Structural Elements)',
      'BS 7608 (Code of Practice for Fatigue Design of Steel)'
    ]
  },
  'computational-fluid-dynamics': {
    id: 'computational-fluid-dynamics',
    number: '07',
    slug: 'computational-fluid-dynamics',
    title: 'Computational Fluid Dynamics (CFD)',
    shortDescription: '3D fluid dynamics simulation of velocity profiles, pressure losses, turbulence, thermal mixing, erosion, and multiphase flows.',
    heroHeadline: 'Computational Fluid Dynamics for Flow, Thermal and Performance Analysis',
    heroDescription: 'UNIDATA Engineering applies advanced CFD fluid flow simulation to diagnose fluid behavior, optimize internal flow pathways, eliminate dead zones, and prevent fluid-induced erosion in process equipment.',
    overview: [
      'UNIDATA Engineering performs Computational Fluid Dynamics (CFD) studies to accurately model single-phase and multiphase fluid behavior through complex piping manifolds, control valves, heat exchangers, and process vessels.',
      'Our CFD analysis replaces visual trial-and-error with quantitative fluid mechanics insights, identifying recirculation zones, pressure drop hot spots, and erosion risks early.'
    ],
    capabilities: [
      '3D single-phase & multiphase fluid flow analysis',
      'Pressure drop evaluation & flow distribution optimization',
      'Velocity distribution & turbulence modelling (k-epsilon, k-omega SST)',
      'Thermal & heat transfer analysis (conduction, convection, radiation)',
      'Mixing, dispersion & chemical reaction studies',
      'Particulate erosion assessment & impingement mapping',
      'Ventilation & HVAC airflow distribution in enclosures',
      'Cooling performance optimization for equipment packages'
    ],
    sections: [
      {
        title: 'CFD Applications in Industrial Engineering',
        description: 'CFD numerical flow modeling is ideal for resolving complex thermal-fluid interactions across industrial facilities:',
        items: [
          'Flow distribution headers & manifold balancing',
          'Control valve pressure drop & cavitation prediction',
          'Separator vessel internal flow baffle optimization',
          'Mixing tee thermal striping & dispersion analysis',
          'Sand/solid particle erosion prediction in elbows and chokes',
          'Enclosure ventilation airflow & hot spot elimination'
        ]
      },
      {
        title: 'Engineering Benefits of CFD',
        description: 'Applying CFD provides critical performance insights:',
        items: [
          'Visualizes internal fluid streamlines impossible to measure physically',
          'Reduces system pressure losses, lowering pump power consumption',
          'Extends equipment lifespan by identifying erosion-prone zones',
          'Guarantees uniform flow distribution across heat exchangers and filters'
        ]
      }
    ],
    deliverables: [
      'Detailed CFD Flow Analysis Report',
      '3D Velocity Streamline & Vector Visualizations',
      'Internal Static & Total Pressure Contour Plots',
      'Turbulent Kinetic Energy & Recirculation Zone Summary',
      'Temperature Distribution & Heat Flux Maps',
      'Erosion Rate Density & Impingement Point Summary',
      'Geometry Modification Recommendations for Flow Optimization'
    ],
    codes: [
      'API RP 14E (Erosion Velocity Limits in Piping)',
      'ASME PTC 19.11 Fluid Flow Measurement',
      'ISO 5167 Flow Measurement Standards'
    ]
  }
};

export const INDUSTRY_SECTORS: IndustrySector[] = [
  {
    id: 'oil-gas',
    title: 'Oil & Gas',
    description: 'Upstream exploration, midstream transport, and downstream processing facilities requiring high-pressure piping, surge protection, and structural skids.',
    iconName: 'Flame',
    applications: ['Process Skids', 'Manifolds & Header Systems', 'High-Pressure Piping', 'Surge Mitigation']
  },
  {
    id: 'petrochemical',
    title: 'Petrochemical & Refining',
    description: 'Refineries and chemical plants needing thermal expansion stress analysis, high-temperature line sizing, FEA nozzle evaluation, and hydraulic calculations.',
    iconName: 'Factory',
    applications: ['Reactor Tie-ins', 'Thermal Stress Analysis', 'Column Piping Layouts', 'Pump Piping Integrity']
  },
  {
    id: 'chemical-processing',
    title: 'Chemical Processing',
    description: 'Corrosive liquid and chemical injection facilities requiring specialized material selection, line velocity control, and skid 3D modelling.',
    iconName: 'FlaskConical',
    applications: ['Chemical Injection Skids', 'Metering Packages', 'Two-Phase Hydraulic Analysis', 'Corrosion Line Sizing']
  },
  {
    id: 'marine-offshore',
    title: 'Marine & Offshore',
    description: 'FPSO vessels, offshore topsides, and marine platforms demanding compact skid footprint design, DNV frame compliance, and lifting lug FEA.',
    iconName: 'Ship',
    applications: ['FPSO Topside Modules', 'DNV 2.7-1 / 2.7-3 Frame Check', 'Lifting Lug Calculations', 'Motion Vector Load Analysis']
  },
  {
    id: 'power-generation',
    title: 'Power Generation',
    description: 'Thermal, combined-cycle, and industrial power plants requiring ASME B31.1 power piping design, steam line stress analysis, and boiler feed water hydraulics.',
    iconName: 'Zap',
    applications: ['Steam Line Stress Analysis', 'Boiler Feed Hydraulics', 'Cooling Water Piping', 'Turbine Nozzle Load Checks']
  },
  {
    id: 'fpso-topsides',
    title: 'FPSO & Topside Modules',
    description: 'Specialized modular engineering for floating production storage and offloading units with tight space constraints and high dynamic loads.',
    iconName: 'Anchor',
    applications: ['Compact Skid Layouts', 'Dynamic Motion Analysis', 'Weight & CG Calculation', 'Multi-disciplinary Interface']
  },
  {
    id: 'process-skids',
    title: 'Process Skid Packages',
    description: 'Turnkey engineering for pump skids, metering units, chemical injection modules, and gas filtration skids.',
    iconName: 'Boxes',
    applications: ['Base Frame Design', 'Skid Piping 3D Model', 'Structural Lifting Check', 'Fabrication Drawings']
  },
  {
    id: 'industrial-plants',
    title: 'Industrial Plants',
    description: 'Manufacturing plants, utilities, and process facilities needing plant piping modifications, utility hydraulics, and structural platforms.',
    iconName: 'Building2',
    applications: ['Plant Expansion Engineering', 'Utility Pipe Routing', 'Access Platforms & Steelwork', 'As-Built Documentation']
  },
  {
    id: 'buildings',
    title: 'Buildings & MEP Facilities',
    description: 'Commercial facilities and industrial complexes requiring chilled water piping hydraulics, pump head sizing, and DfMA modular structural frames.',
    iconName: 'Building',
    applications: ['Chilled Water Hydraulics', 'Pump Sizing', 'DfMA Structural Modules', 'Code Compliance Approval']
  }
];

export const WORKFLOW_STEPS = [
  {
    number: '01',
    title: 'Project Requirement Review',
    description: 'We review client specifications, design basis documents, P&IDs, equipment datasheets, spatial constraints, and international code requirements.',
    detail: 'Ensures absolute clarity on design criteria, operating cases, and project scope prior to starting model creation.'
  },
  {
    number: '02',
    title: 'Engineering Development',
    description: 'We develop the piping layout, 3D model, hydraulic calculation, stress model, FEA mesh, CFD domain, or structural design as required.',
    detail: 'Executed in 3D CAD / FEA / Stress software following proven engineering methodologies and industry standards.'
  },
  {
    number: '03',
    title: 'Internal Technical Review',
    description: 'We check design accuracy, constructability, code compliance, nozzle allowables, interface clearances, and safety access.',
    detail: 'Strict internal engineering QA/QC review by experienced leads before issuing drafts to the client.'
  },
  {
    number: '04',
    title: 'Client Review & Coordination',
    description: 'We coordinate with clients, EPC project teams, fabricators, and equipment suppliers to resolve comments and optimize design efficiency.',
    detail: 'Responsive technical communication and rapid resolution of review markups or site constraints.'
  },
  {
    number: '05',
    title: 'Final Deliverables',
    description: 'We issue completed engineering documents, approved drawings, 3D CAD models, material take-offs, and calculation reports.',
    detail: 'Comprehensive final package ready for procurement, shop fabrication, site installation, and PE/QP endorsement.'
  }
];

// Everything still to be confirmed lives here. Fill in a value and the site updates.
// null = not confirmed. Draft builds highlight it; `npm run build:live` refuses to build without it.

export default {
  // Required before launch
  facts: {
    siteUrl: null,            // 'https://www.example.co.uk'
    companyName: 'Tareez Dental Solutions Ltd', // registered name, exactly as at Companies House
    companyNumber: '17373209',
    registeredOffice: 'Unit 1, Brookfield Road, Hinckley, Leicestershire, LE10\u00a02LL',
    icoNumber: null,          // reference from the ICO data protection fee register
    phone: null,
    email: 'tareezdentalsolutions@gmail.com',
    openingHours: null,       // 'Monday to Friday, 9am to 5pm'
    regulatoryEmail: null,
    formEndpoint: 'https://formsubmit.co/ajax/tareezdentalsolutions@gmail.com', // FormSubmit emails each request; its first message needs confirming in the inbox
    // Drafted from the brief; needs the owner's approval (see signOff)
    companyStory: 'Tareez was set up to be a supplier that UK dental practices can trust for custom-made prosthetics. A partner laboratory in Pakistan makes the work. Tareez is the UK company that imports it, acts as UK Responsible Person and answers for it.',
    ukTeam: 'Our UK team is your point of contact from the first quote to after delivery.', // add names and roles here if you want them shown
    labProfile: null,         // location, size, team: only what the laboratory agrees to publish
    labEquipment: null,
    qualityChecks: null,      // the checks the laboratory actually carries out at each stage
    retentionPeriod: null,    // how long enquiry data is kept
    transferSafeguard: null,  // legal mechanism for sending personal data to Pakistan
    patientDataNotice: null,  // how scans and prescriptions (health data) are handled
    paymentTerms: null,
    deliveryTerms: null,
    remakePolicy: null,
    liabilityTerms: null,
  },

  // Left off the live site until confirmed; they do not block launch
  optional: {
    turnaround: null,
    mhraRegistration: null,   // registration status only. Never "approved" or "certified"
    labCertifications: null,  // only certificates held, and approved in writing by the laboratory
  },

  // Must all be true before launch
  signOff: {
    'Product pictures are licensed, and a dental technician has checked them': false,
    'Tareez has approved the About Us wording (our story, UK team)': false,
    'ICO data protection fee registered': false,
    'Solicitor has reviewed the three legal pages': false,
    'Laboratory has approved in writing what the site says about it': false,
  },

  // cleared: true only for photos you own or have licensed
  // All are AI-made illustrations: keep the technician off About and Our Laboratory, where it would pass for the real team
  photos: {
    dentures: { file: 'prosthetics.jpg', w: 1672, h: 941, cleared: false, alt: 'A ceramic bridge and an implant-supported denture on marble stands' },
    lab: { file: 'technician.jpg', w: 1672, h: 941, cleared: false, alt: 'A dental technician finishing a dental model at a workbench' },
    patient: { file: 'hero/patient.webp', w: 1387, h: 1463, cleared: false, alt: '' }, // Home banner
  },

  // confirmed: true only once the laboratory AND the regulatory assessment for that family are settled.
  // materials: the confirmed list. examples: shown in drafts only.
  products: [
    { slug: 'crowns', name: 'Crowns', confirmed: false, materials: null, examples: 'zirconia, ceramic, metal',
      short: 'Full coverage for a single prepared tooth.',
      what: 'A crown is a fixed restoration that covers a prepared tooth. It is made to the shape, contacts and shade you prescribe.',
      purpose: 'To restore the form and function of a tooth that you have assessed as needing full coverage.',
      send: ['Scan or impression of the prepared tooth', 'Opposing arch and bite registration', 'Shade and material', 'Margin and contact instructions'] },
    { slug: 'bridges', name: 'Bridges', confirmed: false, materials: null, examples: 'zirconia, ceramic, metal',
      short: 'Fixed replacement for one or more missing teeth.',
      what: 'A bridge is a fixed restoration that replaces one or more missing teeth, supported by neighbouring teeth.',
      purpose: 'To fill a gap where you have judged the supporting teeth suitable.',
      send: ['Scan or impression of the abutment teeth', 'Opposing arch and bite registration', 'Pontic design', 'Shade and material'] },
    { slug: 'dentures', name: 'Dentures', confirmed: false, materials: null, examples: 'acrylic, metal',
      short: 'Removable full and partial dentures.',
      what: 'A denture is a removable appliance that replaces some or all of the teeth in an arch.',
      purpose: 'To replace missing teeth where you have prescribed a removable option.',
      send: ['Scan or impression of the arch', 'Bite registration', 'Tooth shade and mould', 'Clasp and base design for partial dentures'] },
    { slug: 'implant-prosthetics', name: 'Implant prosthetics', confirmed: false, materials: null, examples: 'zirconia, ceramic, metal, acrylic',
      short: 'Restorations supported by dental implants.',
      what: 'Implant prosthetics are crowns, bridges and dentures that attach to implants already placed by the clinician.',
      purpose: 'To restore one tooth, several teeth or a full arch on implants.',
      send: ['Implant system and platform size', 'Scan with scan bodies, or impression with copings', 'Opposing arch and bite registration', 'Screw- or cement-retained preference'] },
    { slug: 'veneers', name: 'Veneers', confirmed: false, materials: null, examples: 'ceramic',
      short: 'Thin facings for the front surface of teeth.',
      what: 'A veneer is a thin facing bonded to the front surface of a tooth.',
      purpose: 'To change the visible surface of a tooth, where you have prescribed it.',
      send: ['Scan or impression of the preparations', 'Shade, including the shade of the prepared tooth', 'Photographs, with patient consent', 'Wax-up or design notes'] },
    { slug: 'inlays-onlays', name: 'Inlays / Onlays', confirmed: false, materials: null, examples: 'ceramic, metal',
      short: 'Indirect restorations for part of a tooth.',
      what: 'An inlay fits within the cusps of a tooth. An onlay also covers one or more cusps. Both are made outside the mouth and then fitted.',
      purpose: 'To restore part of a back tooth where full coverage is not prescribed.',
      send: ['Scan or impression of the preparation', 'Opposing arch and bite registration', 'Shade and material', 'Contact instructions'] },
    { slug: 'aligners', name: 'Aligners', confirmed: false, materials: null, examples: 'thermoplastic',
      short: 'Removable trays made to your treatment plan.',
      what: 'Aligners are a series of clear removable trays, each made for one stage of a treatment plan.',
      purpose: 'To move teeth in line with a plan set and supervised by the treating clinician.',
      send: ['Full-arch scans, upper and lower', 'Bite scan', 'Your treatment plan', 'Attachment and staging instructions'] },
    { slug: 'retainers', name: 'Retainers', confirmed: false, materials: null, examples: 'thermoplastic, acrylic, metal wire',
      short: 'Appliances to hold tooth position.',
      what: 'A retainer is an appliance shaped to the patient’s teeth in their current position.',
      purpose: 'To help hold teeth in position after orthodontic treatment, as prescribed.',
      send: ['Current scan or impression of the arch', 'Retainer type', 'Wire position for bonded retainers', 'Any trimming instructions'] },
    { slug: 'night-guards', name: 'Night Guards', confirmed: false, materials: null, examples: 'acrylic, thermoplastic',
      short: 'Removable guards worn over the teeth at night.',
      what: 'A night guard is a removable appliance worn over the upper or lower teeth during sleep.',
      purpose: 'To place a protective layer between the upper and lower teeth, as prescribed.',
      send: ['Scans or impressions of both arches', 'Bite registration at the opening you want', 'Upper or lower', 'Hard, soft or dual-layer preference'] },
    { slug: 'surgical-guides', name: 'Surgical Guides', confirmed: false, materials: null, examples: 'printed resin',
      short: 'Templates made to your implant plan.',
      what: 'A surgical guide is a template that fits over the teeth or tissue and carries the drill positions from your implant plan.',
      purpose: 'To transfer a clinician’s approved implant plan to the mouth during surgery.',
      send: ['Approved implant plan', 'CBCT data and intra-oral scan', 'Implant system and guided kit', 'Sleeve and support type'] },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// Site-wide details used in the footer. Edit here – no component changes needed.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  name: "Techlinx IT Services pvt ltd.",

  // Short company description shown under the logo in the footer.
  about:
    "Techlinx is an HR technology consulting and services company helping enterprises implement, integrate and optimize their talent acquisition technology platforms.",

  address:
    "6th floor, White Field Rd, Laxmi Cyber City, Whitefields, HITEC City, Kondapur, Telangana 500081.",

  email: "info@techlinx.ai",

  linkedin: {
    // [CHECK] Confirm this is your company page address.
    url: "https://www.linkedin.com/company/techlinx-it-services-pvt-ltd/",
    // Numeric LinkedIn company ID for the official Follow plugin (live count).
    // Find it: company page > Admin view > the number in the URL
    // (linkedin.com/company/<ID>/admin). Leave "" to show the static button.
    companyId: "102691007",
    // Number shown under the Follow button. It is NOT live: update it by hand,
    // or set to null to hide the number.
    followers: null,
  },

  phenomPartner: {
    // Cropped from the image supplied by Techlinx. Replace this file with the
    // official Phenom Certified Partner artwork (PNG/SVG, ideally 2x size).
    logo: "/images/PhenomCertifiedPartnerLogo.png",
    location: "https://www.phenom.com/marketplace/partners/techlinx",
    alt: "Phenom Certified Partner",
  },
};

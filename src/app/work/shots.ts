/** A piece of a picture in public/img: left, top, width and height in the picture's own pixels. */
export type Shot = { pic: string; box: [number, number, number, number]; text: string; wide?: boolean };
export type Gallery = {
  shots: Shot[];
  /** Where each phone starts in the long phone capture, in pixels. Chosen to skip half-loaded parts. */
  phones?: number[];
  /** Where the long computer capture starts, in pixels. Left out when the capture has empty parts. */
  page?: number;
};

/** Close-ups for each project. Captions say only what the picture shows. */
export const gallery: Record<string, Gallery> = {
  coastal: {
    shots: [
      { pic: "tall-coastal", box: [0, 536, 1300, 490], wide: true, text: "Product groups first, then a finder that narrows the list one step at a time." },
      { pic: "tall-coastal", box: [650, 0, 650, 490], text: "Order status, the cart and sign in stay in the header." },
      { pic: "tallp-coastal", box: [0, 690, 560, 422], text: "On a phone, the same groups become a simple list." },
    ],
    phones: [0, 1640, 3080],
    page: 0,
  },
  erp: {
    shots: [
      { pic: "site-erp", box: [300, 215, 1370, 580], wide: true, text: "Every order in one table, with its buyer, its papers and its delivery date." },
      { pic: "site-erp", box: [740, 225, 600, 452], text: "PI is the proforma invoice, LC the letter of credit. A red cross means it is missing." },
      { pic: "site-erp", box: [0, 78, 600, 452], text: "Orders, invoices, LC papers and accounts share one menu." },
    ],
  },
  broad: {
    shots: [
      { pic: "tall-broad", box: [60, 1545, 1180, 472], wide: true, text: "Free classes fill the first row, so a student can try before paying." },
      { pic: "tall-broad", box: [85, 2022, 560, 422], text: "The fee, the old price and the discount sit right above the enrol button." },
      { pic: "tall-broad", box: [660, 110, 580, 437], text: "The first screen already shows a course and its fee." },
    ],
    phones: [0, 1640, 3530],
  },
  sannai: {
    shots: [
      { pic: "tall-sannai", box: [30, 1870, 1240, 470], wide: true, text: "Every card has the price, a buy button and an add to cart button." },
      { pic: "tall-sannai", box: [850, 0, 450, 339], text: "Language, cart and login stay in the header." },
      { pic: "tall-sannai", box: [40, 2370, 542, 408], text: "Each product family gets its own shelf." },
    ],
    phones: [0, 680, 2290, 2960],
  },
  lso: {
    shots: [
      { pic: "tall-lso", box: [170, 2410, 960, 410], wide: true, text: "Free questions for both exams, each with an explained answer." },
      { pic: "tall-lso", box: [60, 84, 640, 482], text: "The first screen says what a practice set includes." },
      { pic: "tallp-lso", box: [0, 3985, 560, 422], text: "Tutoring options are listed with their prices." },
    ],
    phones: [1400, 2800, 3655],
  },
  akashbari: {
    shots: [
      { pic: "tall-akashbari", box: [0, 2195, 1300, 565], wide: true, text: "The gallery gives group photos the full width of the page." },
      { pic: "tall-akashbari", box: [30, 160, 630, 474], text: "Destinations, packages and medical services are one tap away." },
      { pic: "tall-akashbari", box: [680, 100, 590, 444], text: "Offer posters have their own place in the first screen." },
    ],
    phones: [0, 1850, 3360],
  },
  sage: {
    shots: [
      { pic: "tall-sage", box: [80, 1955, 1140, 660], wide: true, text: "Each class has its own card, with boys and girls listed separately." },
      { pic: "tall-sage", box: [80, 840, 545, 410], text: "Two free classes before admission, said in the heading." },
      { pic: "tall-sage", box: [650, 910, 580, 437], text: "A real classroom, during a class." },
    ],
    phones: [0, 1530, 3250],
    page: 0,
  },
  sinamm: {
    shots: [
      { pic: "tall-sinamm", box: [116, 1802, 976, 268], wide: true, text: "The safety section uses real site photos." },
      { pic: "tall-sinamm", box: [110, 2612, 720, 542], text: "Each project card shows the value of the work and whether it is complete." },
      { pic: "tall-sinamm", box: [60, 60, 860, 647], text: "An aerial view of a site opens the page." },
    ],
  },
  dineflow: {
    shots: [
      { pic: "cover-dineflow", box: [450, 190, 640, 482], text: "Sales, orders and customers for today come first." },
      { pic: "cover-dineflow", box: [725, 472, 500, 377], text: "Recent orders sit beside the split by order type." },
    ],
  },
  elan: {
    shots: [
      { pic: "cover-elan", box: [505, 200, 500, 377], text: "One large picture and one action open the app." },
      { pic: "cover-elan", box: [505, 480, 500, 377], text: "Each piece shows its price before it is opened." },
    ],
  },
  "form-finish": {
    shots: [
      { pic: "cover-form-finish", box: [235, 80, 525, 395], text: "The booking button is in the header and again under the headline." },
      { pic: "cover-form-finish", box: [775, 130, 500, 377], text: "Three prices, side by side, on the home page." },
    ],
  },
  construction: {
    shots: [
      { pic: "cover-construction", box: [370, 165, 600, 452], text: "Each choice shows its size and whether it is approved." },
      { pic: "cover-construction", box: [900, 360, 600, 452], text: "The supervisor opens one room and sees what to install." },
    ],
  },
  dental: {
    shots: [
      { pic: "cover-dental", box: [450, 235, 590, 444], text: "Each case sits in the stage it has reached." },
      { pic: "cover-dental", box: [900, 345, 600, 452], text: "The clinic opens the same case on a phone." },
    ],
  },
  wholesale: {
    shots: [
      { pic: "cover-wholesale", box: [445, 150, 600, 452], text: "Items bought before, with the price and the stock on each." },
      { pic: "cover-wholesale", box: [900, 345, 600, 452], text: "The same order on a phone, with one button to repeat it." },
    ],
  },
};

/* =====================================================================
   SITE CONFIG — this is the only file you need to edit day to day.

   - Text in quotes can be changed freely.
   - Image paths are relative to the site folder, e.g. "assets/images/archive/vfx-01.jpg".
     Drop new photos into assets/images/... and add their path here.
   - Keep the commas between items. If the page goes blank after an edit,
     a missing comma or quote in this file is the usual cause.
   ===================================================================== */

window.SITE = {
  brand: "4VR",
  byline: "by unfortunatevent",
  email: "contact.unfortunatevent@gmail.com",

  /* Left side of the top bar. "href" is the page each button opens. */
  navLeft: [
    { label: "SHOP", href: "shop.html" },
    { label: "ARCHIVE", href: "archive.html" },
    { label: "SPHERE", href: "index.html" } // new button: opens the photo-sphere view
  ],

  /* Icons on the right side of the top bar (and in the footer).
     Leave a link as "" to hide that icon. */
  socials: {
    youtube: "https://www.youtube.com/", // TODO: replace with the real channel URL
    soundcloud: "https://soundcloud.com/sensesrundry",
    tumblr: "https://unfortunateventprivate.tumblr.com/",
    instagram: "https://www.instagram.com/unfortunatevent.ca/"
  },

  /* Homepage background video and the photos that tile the spinning sphere. */
  hero: {
    video: "assets/video/hero.mp4",
    poster: "assets/images/hero-poster.jpg"
  },
  sphere: {
    // Photos are repeated around the sphere until it is full, so any number works.
    images: [
      "assets/images/photos/01.jpg",
      "assets/images/photos/02.jpg",
      "assets/images/photos/03.jpg",
      "assets/images/photos/04.jpg",
      "assets/images/photos/05.jpg",
      "assets/images/photos/06.jpg",
      "assets/images/photos/07.jpg",
      "assets/images/photos/08.jpg",
      "assets/images/photos/09.jpg",
      "assets/images/photos/10.jpg",
      "assets/images/photos/11.jpg",
      "assets/images/photos/12.jpg",
      "assets/images/photos/13.jpg",
      "assets/images/photos/14.jpg",
      "assets/images/photos/15.jpg",
      "assets/images/photos/16.jpg",
      "assets/images/photos/17.gif",
      "assets/images/photos/18.gif"
    ]
  },

  /* ARCHIVE page. Each section is one wide tile on the 2-column grid; clicking
     it opens a photo gallery of "photos".
     - "slug": short name used in the link (lowercase, no spaces).
     - "title" and "subtitle": the lines that slide in on hover. Put \n in the
       subtitle to split it over more lines, e.g. "Autumn / Winter\nCollection".
     - "cover": one wide photo, or two photos in [ ] shown side by side.
       Leave it out to use the first two gallery photos. */
  archive: {
    sections: [
      {
        slug: "4vr",
        title: "4VR",
        subtitle: "Collection",
        photos: ["assets/images/photos/01.jpg", "assets/images/photos/02.jpg", "assets/images/photos/03.jpg", "assets/images/photos/15.jpg"]
      },
      {
        slug: "vfx",
        title: "VFX",
        subtitle: "Video\nEffects",
        photos: ["assets/images/photos/04.jpg", "assets/images/photos/05.jpg", "assets/images/photos/17.gif", "assets/images/photos/18.gif"]
      },
      {
        slug: "costumes-and-styling",
        title: "Costumes & Styling",
        subtitle: "Wardrobe\nStyling",
        photos: ["assets/images/photos/06.jpg", "assets/images/photos/07.jpg", "assets/images/photos/08.jpg", "assets/images/photos/16.jpg"]
      },
      {
        slug: "visual-art",
        title: "Visual Art",
        subtitle: "Illustrations",
        photos: ["assets/images/photos/09.jpg", "assets/images/photos/10.jpg", "assets/images/photos/11.jpg", "assets/images/photos/01.jpg"]
      },
      {
        slug: "design",
        title: "Design",
        subtitle: "Graphics",
        photos: ["assets/images/photos/12.jpg", "assets/images/photos/13.jpg", "assets/images/photos/14.jpg", "assets/images/photos/02.jpg"]
      }
    ]
  },

  /* SHOP. Each product's "stripeLink" is a Stripe Payment Link
     (Stripe Dashboard → Payment Links → New → copy the https://buy.stripe.com/... link).
     Leave stripeLink "" to show "Coming soon". Set soldOut: true to show "Sold out". */
  shop: {
    products: [
      {
        name: "Sample Tee",
        price: "$45 CAD",
        images: ["assets/images/photos/03.jpg"],
        description: "Placeholder product. Replace with the real item.",
        stripeLink: "",
        soldOut: false
      },
      {
        name: "Sample Cap",
        price: "$35 CAD",
        images: ["assets/images/photos/05.jpg"],
        description: "Placeholder product. Replace with the real item.",
        stripeLink: "",
        soldOut: false
      }
    ]
  },

  /* Email list sign-up in the footer. Paste the form URL from your mailing
     service (Mailchimp, Buttondown, Formspree, ...). Leave "" and the form
     opens an email to the address above instead. */
  emailListAction: "",

  refundPolicy:
    "For urgent orders, please coordinate with customer service. The buyer is responsible for all international customs and duties. All sales are final."
};

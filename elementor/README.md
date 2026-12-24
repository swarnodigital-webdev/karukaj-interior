# Karukaj header and hero

Reference: https://swarnodigital-webdev.github.io/karukaj-interior/?v=2398de98

## Install on a draft page

1. Extract the kit. Import only ONE template through Elementor > Templates > Saved Templates > Import Templates, or use the upload icon in the editor's template library. Insert the saved template as the first top-level container. Do not import the whole kit ZIP as a site kit.
2. Choose Karukaj-Elementor-Pro.json for the matching requirement dropdown and native Elementor Pro Form. Under Actions After Submit > Email, set the recipient to the approved business mailbox and test delivery before launch. The default is [admin_email]. Review consent, privacy text and phone validation. This uses a Tel field, not a strict ten-digit validation rule.
3. Or choose Karukaj-Fluent-3.json for Elementor Free with the existing Fluent Forms ID 3. The Shortcode widget renders that form unchanged. It currently has different labels and no requirement selector. To match the reference, duplicate form 3 first, add a required dropdown between phone and checkbox with the eight service choices, make WhatsApp consent optional and unchecked, update the button and labels, then use the duplicate's ID in the Shortcode widget. Keep the original form and its other placements intact. Check form notifications.
4. Set the page to full width, no sidebars or page title. Remove any outer theme padding. Hide the separate site header on this page only to avoid duplication. Canvas is useful for an isolated preview and also hides the theme footer.
5. WPCode > Add Snippet > Add Your Custom Code. Choose CSS Snippet. Paste all of Karukaj.css including the font data, without style tags. Use Auto Insert > Site Wide Header. Activate. For easier editing search for 'Scope and design controls'.
6. Add a JavaScript Snippet with Karukaj.js, without script tags. Auto Insert > Site Wide Footer. Activate. Scope both snippets to this page if desired. Test on the frontend. Editor preview may omit WPCode. Refresh Elementor CSS and clear page cache if necessary.
7. Set target section CSS IDs without # in Advanced. The template provides home and quote. Set services, projects, about, process, contact on your corresponding sections. For the existing Karukaj site you can instead change the Button links to #see-our-work, #how-we-work and #contact-us. Point About Us at your actual About section. The work CTA and Our Work must use the same target.
8. Check the Image widgets after import. They initially reference the GitHub Pages assets. If WordPress cannot import an image, select the matching file in Media Library. The downloadable kit includes the six originals in images/. Edit slide names at the top of Karukaj.js if replacing images. Verify navigation, phone, slider, layout and a test email on desktop and mobile before publishing.

## Navigator and CSS Classes

The classes are already assigned under Advanced > CSS Classes. Enter class names without a leading dot. Use Navigator to select overlapping images. Keep all containers full width, not boxed. Do not add spacer widgets.

    kj-hero (home)
      kj-frame
        kj-header
          kj-logo                         Image
          kj-toggle                       Button
          kj-menu                         Container of individual Buttons
            kj-nav-home / kj-nav-services / kj-nav-projects
            kj-nav-about / kj-nav-process / kj-nav-contact / kj-nav-phone
          kj-phone                        Button
          kj-corner > kj-quote-btn        Container > Button
        kj-room
          kj-slide kj-slide-0             Full-Home-Interior.webp
          kj-slide kj-slide-1             Luxury.webp
          kj-slide kj-slide-2             Furniture-Designs.webp
          kj-slide kj-slide-3             Office-1.webp
          kj-slide kj-slide-4             Garden-1.webp
          kj-panel (quote)
            kj-form-title / kj-form-copy  Heading widgets
            kj-form                       Elementor Form or Fluent Shortcode
            kj-privacy                    Heading with p tag
          kj-controls
            kj-label / kj-prev / kj-next  Heading and two Buttons
        kj-intro
          kj-headline                     H1, keep the em tags on line two
          kj-description                  Heading with p tag
          kj-work                         Button

Change --curve for the cutouts, --inset for the outer gutter, --panel for the form width and --accent for the button gradient. Breakpoints are 1250, 1150, 960, 700 and 360px. The header is integrated into this hero only. The current logo is an image. Menu items are editable Elementor Buttons, not synced to a WordPress menu. No HTML widget is required.

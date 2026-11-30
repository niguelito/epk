# Jackson Porter EPK

Run `npm install` and `npm run dev`, then open [the local site](http://localhost:3000). Use `npm run lint` and `npm run build` to check changes before deploying.

## Update the press kit

- **Biography, recordings, testimonials, upcoming dates, and booking details** are in `app/content.ts`. Add a YouTube `/embed/…` or Vimeo `player.vimeo.com/video/…` URL to each recording. The first entry also appears on Home. Set `audioTrack.src` to show the optional audio player. Upcoming Performances appears when its list has an entry.
- **Booking** uses the visitor’s email app. Fill in `booking.email` to address the draft to your professional inbox. Replace the Instagram and YouTube links with your profile URLs.
- **Portrait and hero images** are configured in `app/about/page.tsx` and `app/page.tsx`. Add a portrait to `public/assets/` and replace the Placehold URL with its `/assets/…` path. The current hero uses `public/banner.jpg`.
- **Repertoire** is grouped by period in `app/performances/page.tsx`.
- **Compositions** are listed in `app/content.ts`. Each entry can include a recording link (`recordingUrl`) and a score link (`scoreUrl`).
- **Press downloads** are listed in `app/press-kit/page.tsx`. Replace the PDFs in `public/assets/` when you update the press copy. If you add a collection of press photos, update the photo link and file description together.

The supplied PDF originals are preserved under `.private/`. Keep anything intended for private use outside `public/`.

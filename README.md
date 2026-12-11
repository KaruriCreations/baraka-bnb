# Baraka Homes, Sagana

Website for **Baraka Homes**: two one-bedroom stays in Sagana town, Kirinyaga County, hosted by Rosaline.
Live at **https://baraka-bnb.vercel.app**

Built with [Astro](https://astro.build) and Tailwind CSS, deployed on Vercel. The pages are plain static HTML
(very fast); the only server code is a small function that reads the Airbnb calendars.

## Updating the content

Almost everything the site says is in **`src/data/site.ts`**:

| What | Where in `site.ts` |
| --- | --- |
| Phone, WhatsApp, email, check-in times | `BUSINESS` |
| Overall rating and review count | `BUSINESS.rating`, `BUSINESS.reviewCount` |
| Each home: price, rating, description, photos | `HOMES` |
| Amenities | `AMENITIES` |
| Guest reviews (copied from Airbnb) | `REVIEWS` |
| Things to do nearby | `ACTIVITIES` |
| FAQ | `FAQ` |

Home photos live in `src/assets/homes/`. Astro turns them into small WebP files in several sizes at build time,
so you can drop in the original phone photos.

## Bookings

- **WhatsApp:** the booking form writes the full request (home, dates, guests, estimate, name, phone) into a
  WhatsApp message to the host.
- **Email:** the same form can send it by email through Formspree (`BUSINESS.formspree`).
- **Booked dates (optional):** add the Airbnb calendar export links in Vercel → Project Settings →
  Environment Variables. The form then warns guests when the dates they picked are already booked.

  ```
  AIRBNB_ICAL_COZY=<Airbnb → Peaceful Cozy → Calendar → Availability → Export calendar link>
  AIRBNB_ICAL_LUXURY=<same for Peaceful Luxury>
  ```

  Without them the site still works; guests just confirm availability on WhatsApp.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build
```

## Credits

Photos of the homes © Baraka Homes. Activity photos from [Unsplash](https://unsplash.com) (Unsplash License).
Icons from [Lucide](https://lucide.dev). Website by [Vincent Maina](https://karuri-liard.vercel.app).

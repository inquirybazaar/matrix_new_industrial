# Matrix Tissues website

Next.js + Tailwind site for a paper-tissue brand, built to match the approved UI design.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Pages
`/`, `/about`, `/products`, `/contact`. Product cards on `/products` are edited in `src/data/products.js`.

## Contact form
Set `CONTACT_WEBHOOK_URL` (in `.env.local` or your host's settings) to an endpoint that accepts a JSON POST,
such as a Formspree form. Without it, enquiries are not delivered and visitors see an error.

## Where things live
- `src/data/home.js` - all text, product names, links, image paths
- `src/components/` - one component per section (Navbar, Hero, Categories, FeaturedProducts, About, WhyChoose, Industries, Reviews, Faq, Footer)
- `src/app/globals.css` - colours and font scale

## Replacing images
Every picture is a file in `public/images/`. Overwrite a file with your own using the same name
(or change its path in `src/data/home.js`). Placeholders are included for every slot.

| File(s) | Where it shows | Best format |
|---|---|---|
| `hero-box-green.png`, `hero-box-pink.png`, `hero-roll.png`, `hero-napkins.png` | Hero pedestals | Transparent PNG, cropped tight to the product |
| `cat-facial/kitchen/napkins/toilet/multipurpose/specialty.png` | Product Categories cards | Transparent PNG |
| `product-facial/kitchen/napkins/foil.png` | Featured Products pedestal | Transparent PNG |
| `about-factory.jpg` | About section | JPG, about 900x520 |
| `ind-hotels/offices/hospitals/retail/manufacturing/schools.jpg` | Industries cards | JPG, portrait about 420x520 |
| `reviewer-1.jpg` | Review avatar | Square JPG |

## Scaling
From 1024px wide up, `1rem` scales with the viewport (see `globals.css`), so the layout keeps the
exact proportions of the design at any desktop width. Below 1024px it stacks for mobile.

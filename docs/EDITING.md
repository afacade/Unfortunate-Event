# Editing the 4VR site

Everything on the site is edited at **https://unfortunatevent.ca/admin** (log in with the email
and password you were given). Changes go live as soon as you press **Save**: just refresh the site.

## Archive

**Add a section**
1. Click **Archive sections** → **Create New**.
2. Type a **Title** (e.g. *Visual Art*). The **Subtitle** is optional: each line you type shows up
   as its own line when someone hovers the tile.
3. Under **Gallery photos**, drag photos in (you can drop several at once) or pick ones you
   already uploaded. Drag the handles to change their order.
4. **Cover photo(s)** is optional: one wide photo, or two that sit side by side. If you leave it
   empty, the first two gallery photos are used.
5. Press **Save**. The section appears at the end of the archive page, at
   `/archive/<link name>` (filled in from the title automatically).

**Reorder sections:** in the **Archive sections** list, drag a row by its handle (⋮⋮).

**Remove a section:** open it, click the **⋯** menu next to Save → **Delete**. The photos stay in
**Photos & videos** in case you want them again.

## Shop

1. In Stripe: **Product catalogue → Add product**, then **Payment Links → New**, choose the
   product, turn on shipping address collection if you ship it, and copy the
   `https://buy.stripe.com/...` link. Stock limits, shipping and taxes are set on the Stripe link.
2. In the admin: **Products → Create New**. Fill in the name, the price exactly as it should
   appear (e.g. *$45 CAD*), photos, a short description, and paste the Stripe link.
3. Save.

- No Stripe link yet? Leave it empty and the button says **Coming soon**.
- Tick **Sold out** to show *Sold out* instead of Buy.
- Tick **Hide from shop** to take a product off the site without deleting it.
- Drag rows in the **Products** list to change the order.

## Homepage, links and text

Open **Site settings**:

- **Homepage** tab: the background video (short, muted MP4, ideally under 10 MB), the image shown
  while it loads, and the **Sphere photos** (any number; they repeat to fill the sphere).
- **Brand & links** tab: brand name, contact email, the top-left menu buttons, and the
  YouTube / SoundCloud / Tumblr / Instagram links (leave one empty to hide its icon).
- **Email list & policy** tab: the sign-up form address from your mailing service, and the
  refund policy text.

## Photos and videos

- JPG, PNG, WebP and GIF (animated GIFs keep moving) all work, as do MP4 videos.
- Keep photos under about 2–3 MB each (around 2000 px wide is plenty) so pages load fast.
- **Photos & videos** lists every file. Deleting one there removes it everywhere it's used.

## Admin users

**Admin users → Create New** to give someone else a login. To change your password, click
your account icon (top right).

Family Recipe Book v2.5 — Retro Gaming Dad
==========================================

NEW IN v2.5
  - ⚖️ Scale servings on any recipe: ×½ / ×1 / ×2 / ×3 or − / + servings. Amounts change
    with kitchen fractions (½, ⅓, ¼, ⅛) and tidy units (3 tsp → 1 tbsp, 4 tbsp → ¼ cup,
    ⅛ cup → 2 tbsp). Plain math — works on every phone, offline, no AI. The saved recipe
    does not change unless an editor taps “💾 Save these amounts” (asks first). Grocery
    buttons and Print use the scaled amounts. Lines like “salt to taste” stay as they are.
  - 🎥 Webcam scan (PCs only; phones keep the normal camera/photo buttons): live camera
    view with a camera picker (remembers the last one), Snap with a click or Space, the
    card is found, cropped and straightened automatically (↺ Retake / Use whole picture),
    snap more pages for a long recipe, then ✓ Done reads them with the same text reader.
    Warns when a camera only sends black (NVIDIA Broadcast with its app closed).
  - 🤖 AI clean-up of a scan (Dad’s PC only): in “Check the scanned recipe”, the AI on the
    PC fixes text-reader mistakes and splits name / servings / ingredients / steps. Shows
    Before and After side by side. Anything it could not find in the scanned text is marked
    ⚠ and left unticked; anything unreadable is marked ❓. Nothing is saved until 💾 Save.
  - 🥕 What can I make? (Recipes page and More): uses what is on the Grocery List on this
    device and/or what you type, finds recipes in your books (all books on this device) and
    shows what is missing. “Find recipes” works everywhere; on Dad’s PC “Ask the AI” matches
    smarter (chicken thighs = chicken). Only real recipes from your books are ever shown.
  - AI on phones / other PCs / when Dad’s PC is off: AI buttons are replaced by a note
    “AI … works on Dad’s PC”. Everything else works as before.

HOW THE AI CONNECTS (Dad’s PC)
  The AI (Ollama, model qwen3.8-agent) runs on Dad’s PC. The page talks to the small
  “Family Photo Vault AI Helper” (v1.4.0, 127.0.0.1:11435, starts at sign-in). It only
  answers the Family Photo Vault (file://) and https://arthur1134.github.io — every other
  website is refused — and only passes “list models” and “chat” to Ollama. Nothing leaves
  the PC. The first time, tap “This is Dad’s PC — use AI” (More ☰ → AI helpers, or next to
  any AI button) and Chrome asks “arthur1134.github.io wants to Access other apps and
  services on this device” → Allow. After that it connects by itself. If Block was
  clicked: tune icon left of the address → Site settings → Apps on device → Allow.

NEW IN v2.4
  - 🔎 Checking a scanned recipe: the Ingredients and Steps boxes grow to fit all the text,
    and "⤢ Expand" opens a full-screen editor (tap Done to put the text back).
  - 📷 "Scan more ingredients" / "Scan more instructions": photograph another page (camera
    or a saved photo) and its text is ADDED to the end of that box. The photo is kept with
    the recipe's original scans.

NEW IN v2.3
  - 🔗 After "Share as editor/viewer" a big invite panel shows the link in a box you can
    select, with buttons: Copy link, Share… (phone share sheet), Email it, Text it.
  - More → "Invite links": get anyone's invite link again at any time (does not change
    what they can do).

NEW IN v2.2
  - 🏡 The "McConnell Family Recipe Book" is built in: it is there the first time anyone
    opens the app (no empty "create a book" screen). Arthur and Mom: sign in and it links
    to the existing family Drive folder automatically and is editable. Everyone else sees
    it view-only; until connected it says "Sign in to see family recipes" (then open the
    invite link). Personal books are optional extras (📚 at the top).

NEW IN v2.1
  - 🖨 Print on any recipe: clean printer layout (title, optional photo, serves/times,
    ingredients, numbered steps, optional notes, source link, family-book footer; no
    buttons/menus/comments). Optional 4×6 recipe-card size. Works from phone or PC.
  - 🛒 Add to grocery: items already on the list are marked "Already on list" with a
    choice: Skip (default) or Add another (raises that item's quantity by 1).

NEW IN v2.0
  - Several books. 🏡 "McConnell Family Recipe Book" (Arthur's Drive; Arthur + Mom edit,
    kids view) plus anyone's own 📒 personal books (each in the owner's own Google Drive).
    Tap the book name at the top to switch or create a book. The badge says
    "can edit" or "view only".
  - 📤 Send on any recipe: copies it (with photos, credited "from <name>") to another book.
    Into a book you can edit it goes straight in; kids sending to the family book land in
    the 📥 Submitted recipes inbox, where Arthur/Mom tap Approve or Decline.
  - 💬 Comments on every recipe — everyone who can see the book can comment; you can
    delete your own, Arthur/Mom can delete any.
  - 🔗 Add from a web link (Scan page or More): paste a recipe URL, check, save. The link
    to the original page is kept. If a site blocks reading, paste the text instead.
  - Your v1 recipes moved automatically: Arthur's book became the family book;
    anyone else's v1 recipes are in their "My Recipes" book. Nothing is deleted
    (the old v1 copy stays in the browser as a backup).

WHAT IT IS
  A cozy recipe book for the family. Works on phone and PC, offline too.
  Online version (once published): https://arthur1134.github.io/recipes/

ADD RECIPES
  - 📷 Scan: take a photo of a recipe card/page (or pick one; add more pages if it
    continues). Tap "Read the recipe". The text is read ON YOUR PHONE (nothing uploaded,
    no paid service). Then "Sort into a recipe & review": it fills in the name,
    servings, times, ingredients and steps. Check it, fix anything, Save.
    The original scan picture stays with the recipe.
  - ＋ Add: type a recipe in.
  - Add food photos any time on the recipe page (Camera or Gallery). Photos are
    shrunk on the phone first (about 100–250 KB each).

GROCERY LIST
  On a recipe, tick ingredients → "Add checked to grocery list" (or "Add all").
  You can shorten names and pick the grocery section before adding. Items already
  on the list are not added twice; items in the Grocery List catalogue (Onions,
  Eggs, Chicken Thighs...) are just ticked. Salt/pepper/water start un-ticked.
  Only "Parent" members (you and your wife) see these buttons.

SYNC + SHARING (online version only)
  - "Sign in with Google" at the top. Recipes are saved in your Google Drive folder
    RecipeBook (recipe-book.json + 8 recipe-photos-N.json files).
  - More ☰ → "Share with a parent" (wife) or "Share with a kid". Type their Google
    e-mail. You get a link to send them (Google does not e-mail them).
  - They open the link, tap "Open the family recipe book", sign in with Google,
    select ALL the files shown, press Select. Done once per phone.
  - Kids can view, add and edit recipes. They do not get grocery buttons.
  - While the Google project is in "Testing" mode, every person's Google account must
    be added as a Test user in Google Cloud (see below), and Google asks for
    sign-in again about once a week.

INSTALL ON A PHONE
  iPhone: open the link in Safari → Share → "Add to Home Screen".
  Android: open it in Chrome → ⋮ → "Add to Home screen" / "Install app".

PC COPY
  Double-clicking index.html works for reading/typing recipes on that PC, but
  scanning and Google sync need the online version (browsers block them for files).

BACKUP
  More ☰ → Export (with photos) / Import backup. Import combines, never deletes.

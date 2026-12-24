# AI Travel Agent for MakeMyTrip

A working prototype that plans and books a family trip through conversation, inside MakeMyTrip's own booking card. Made for the Razorpay Design, Design Builder Intern exercise at IIT Roorkee.

**[Open the prototype](https://deepakbdes18.github.io/mmt-ai-travel-agent/)**

This is a redesign concept, not the live MakeMyTrip site. Flights, hotels, prices, ratings and supplier replies are samples, and no real payment is taken.

## Watch the walkthrough

[![Watch the walkthrough video, 54 seconds](docs/walkthrough-cover.jpg)](https://deepakbdes18.github.io/mmt-ai-travel-agent/docs/walkthrough.mp4)

Click the picture to play the video (54 seconds, with sound), or [open the file in this repo](docs/walkthrough.mp4).

![Home page with the booking card and the Myra switch](docs/home.jpg)

## Who it is for

The Family Trip Planner: a parent aged 32 to 42 who plans the yearly family holiday around children and elderly parents, and wants certainty.

> "Plan 5 days in Goa for 6 people including my 4-year-old."

## The idea

Myra stops being a separate chat button. A switch on the booking card turns the form into a conversation and back, and both sides fill in the same trip.

![Myra showing stays with photos, ratings and prices beside the trip so far](docs/myra-stays.jpg)

## Run it on your computer

The page loads its photo search files over HTTP, so use a small local server instead of opening the file directly.

```bash
git clone https://github.com/deepakbdes18/mmt-ai-travel-agent.git
cd mmt-ai-travel-agent
python3 -m http.server 8000
```

Then open http://localhost:8000. There is nothing to install or build.

## What to try

1. Turn on the Myra switch and type "Goa for 6 with my 4-year-old, father cannot climb stairs".
2. Give dates and a budget, for example "20 to 24 January" and "around 1.2 lakh".
3. Choose a flight, a stay and a car. Open Details on a stay to see its photos and rooms.
4. Say yes when Myra asks to hold the trip. One airline changes its fare, so you can see how a price change is handled.
5. Pay with a practice payment, or save the trip to the wishlist and pay later.
6. Attach a photo of a famous place and ask Myra to find it.
7. Turn the switch off and book the same trip by hand.

### Open one screen directly

Add `?start=` and a name to the address, for example `http://localhost:8000/?start=stays`.

| Part of the journey | Names |
| --- | --- |
| Planning with Myra | `myra`, `talk`, `photo`, `unsure`, `abroad`, `dates`, `stays`, `profile`, `plan` |
| Confirming, paying, saving | `summary`, `pay`, `paid`, `wish` |
| Booking by hand | `flights`, `review`, `approved` |
| Errors and notifications | `formerr`, `whoerr`, `offline`, `failed`, `refused`, `soldout`, `payfail`, `timeout`, `holdend`, `inbox` |

## How it answers the brief

| Consideration | In the prototype |
| --- | --- |
| Conversation and input | Myra asks one question at a time, takes free text, chips, a calendar or a photo, and copes with spelling mistakes |
| Planning and transparency | Every pick comes with its reason, such as "you land at 12:55 and rooms open at 14:00" |
| Review and control | "Your trip so far" stays beside the chat, and each part has its own Change button |
| Edge cases | Sold-out seats, a fare change, a hotel saying no, no internet, a failed payment and an expired hold |

## What is real and what is simulated

- **Real:** photo search. A small vision model runs in the browser and compares the photo with 257 places. The photo stays on the device. The first search downloads about 40 MB.
- **Simulated:** Myra's replies follow written rules, not a live language model. Prices, availability, supplier replies and payments are samples.

## Files

```
index.html           page markup
src/app.js           trip logic, Myra's replies and every screen state
src/runtime.js       small template layer on top of React
src/styles.css       styles and motion
assets/              photos, icons and fonts
docs/                walkthrough video and README pictures
assets/photo-search/ vision model and place list
vendor/              React
```

## Credits

- Photo search: [TinyCLIP](https://github.com/wkcn/TinyCLIP), ViT-39M/16 Text-19M trained on YFCC15M, compressed for the browser. MIT License.
- [React](https://react.dev), MIT License. [Lato](https://fonts.google.com/specimen/Lato), SIL Open Font License.
- Place, hotel and car photos are public domain, from Wikimedia Commons. The mountain image and the Batu Caves sample were supplied for this project.
- The MakeMyTrip and Myra names, logos and icons belong to MakeMyTrip. They are used here only to show the concept, and MakeMyTrip has not endorsed this project.

# Chain Gang tests

These tests open the app in a real Chrome and use it like a player: tap scores, mark throws, reload mid-round, lose signal.
GitHub runs them after every push (see `.github/workflows/test.yml`). A red X on a commit means something a player would notice is broken.

Run them yourself (needs Node 20.11 or newer and Google Chrome):

    cd tests
    npm ci
    node run.mjs            # everything, about 6 minutes
    node run.mjs caddy      # one test

| Test | What it proves |
| --- | --- |
| files | Version numbers agree, every offline file exists, no duplicate ids |
| round | A full two-player round: marks, drives, an ace, save, history, reload mid-hole |
| caddy | The tab bar and the Caddy page |
| welcome | The first-run welcome and the folding card top |
| ghost | Challenge links between two phones |
| swap | Swapping courses by QR between two phones |
| share | The "throw Chain Gang to a friend" disc: the code holds only the web address |
| cheers | Chains rattle for par or better, the birdie stamp, a disc flying into the bag, sound off and reduce motion |
| install | The "Install Chain Gang" prompt after the first saved round: Chrome button, iPhone steps, Not now, already installed |
| holes | Add holes from the card and the Play screen (18 becomes 22), delete a round with Undo, clear a course's map spots |
| recap | The round recap: numbers, every throw on an aerial photo, disc by disc, the long share picture, photos kept for offline, the off switch |
| field | Field practice: mark a tee, walk out (the test moves the GPS), tap each disc, aim line, second set, stats, backup, restore |
| wrapup | Field practice: the first-time help, the target and its C1 and C2 circles, Finish session, the wrap-up, Compare sessions |
| marks | Course marks (a mando, a sign, water) with their distances, Caddy talk on the walk up, which way to the next tee, marks in the guide and in a course link |
| custom | Customize your Caddy: every stat switch, Your game, landing and shot shape tags, how you felt, live weather, voice commands, the training dashboard, the Player Card, and marks and notes kept just for me |
| par | Set a hole's par from the Play screen, with Undo, on a course with basket positions too |
| guide | The Course guide: the course from above on an aerial photo, the yardage book, photos kept for offline, the poster and its scan code |
| library | The course library kept as files on the site: find a course by name, town or distance, add it, update it, no signal, and Share with everyone |
| photos | Aerial photos when the photo service is slow or hiccups: the poster and the share picture wait for their photo, a mapped course's photos are saved ahead of time |
| offline | The service worker: opens with no signal, updates cleanly |

The one package used (`playwright-core`) only drives Chrome for these tests. It is not part of the app and never reaches a player's phone.

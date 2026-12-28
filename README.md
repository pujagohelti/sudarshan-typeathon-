
# Sudarshan Typeathon

**Organized by IT Club DNICA • 06–09 Jan 2027**

A frontend-only, 5-minute ZType-inspired falling-words typing competition built with pure HTML, CSS, and JavaScript. Deploys directly on **Netlify Drop** or **GitHub Pages** with zero backend setup.

## Features
- **Required Participant Entry**: Name / Roll No. / ID is required before starting a match.
- **Official 5-Minute Timer (Default)**: Pre-selected at `05:00` (`300s`), with practice options (`180s` and `60s`).
- **Word Lists**:
  - `IT & Coding` (default — includes `algorithm`, `database`, `python`, `firewall`, `compiler`, `syntax`, `network`, `variable`, `debugging`, `encryption`, `boolean`, `frontend`, `server`, `recursion`, and more)
  - `General English`
  - `Hardcore Mix`
- **Minute-by-Minute Endurance Ramp**: Falling speed, spawn rate, and active word cap escalate across 5 stages (`MIN 1` → `MIN 5` during the official 5-minute match).
- **Target Lock & Audio**: Typing a word's first letter locks on with a cyan reticle, fires laser beams, removes typed letters, and destroys completed words with particle bursts and Web Audio sound effects (with Mute/Unmute toggle).
- **Refresh Guard**: Prompts before accidentally refreshing or closing the tab during an active match.
- **Result Card & Share Summary**: Auto-freezes at `00:00` (or breach), displaying Participant Name/ID, Final Score, Average WPM, Accuracy %, Words Destroyed, Errors, and Time Survived/Completed. Includes **Copy Result** (formatted for WhatsApp/Google Forms) and **Play Again**.

## Deploy
- **Netlify Drop**: Drag and drop the `sudarshan-typeathon` folder onto Netlify Drop (`https://app.netlify.com/drop`).
- **GitHub Pages**: Push the files to a GitHub repository, open **Settings → Pages**, and deploy from the `main` branch root.

// Where Chrome lives on this machine. Set CHROME=/path/to/chrome to override.
import fs from 'fs';
const places=['/usr/bin/google-chrome','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe','C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe'];
export const CHROME=process.env.CHROME||places.find(p=>fs.existsSync(p));
if(!CHROME)throw new Error('Chrome not found. Install Google Chrome, or set the CHROME environment variable to its path.');

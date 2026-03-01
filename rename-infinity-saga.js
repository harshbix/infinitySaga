const fs = require('fs');
const path = require('path');

const basePath = 'D:\\Infinity Saga';

const renameMap = [
  { from: '01 - Iron Man [1080p]',                                     to: '01 - Iron Man [1080p]' },
  { from: 'Iron Man 2 (2010) [1080p]',                                 to: '02 - Iron Man 2 (2010) [1080p]' },
  { from: '02 - Captain America - The First Avenger (2011)',           to: '03 - Captain America - The First Avenger (2011)' },
  { from: '03 - The Avengers (2012) [1080p]',                         to: '04 - The Avengers (2012) [1080p]' },
  { from: 'Iron Man 3 (2013) [1080p]',                                 to: '05 - Iron Man 3 (2013) [1080p]' },
  { from: 'Thor The Dark World (2013) [1080p]',                        to: '06 - Thor The Dark World (2013) [1080p]' },
  { from: '04 - Captain America The Winter Soldier (2014)',            to: '07 - Captain America The Winter Soldier (2014)' },
  { from: '05 - Guardians of the Galaxy (2014) [1080p]',              to: '08 - Guardians of the Galaxy (2014) [1080p]' },
  { from: '06 - Avengers Age of Ultron (2015) [1080p]',               to: '09 - Avengers Age of Ultron (2015) [1080p]' },
  { from: 'Ant-Man 2015 1080p BluRay x264 DTS-JYK',                   to: '10 - Ant-Man 2015 1080p BluRay x264 DTS-JYK' },
  { from: '07 - Captain.America.Civil.War.2016.720p.BRRip',           to: '11 - Captain.America.Civil.War.2016.720p.BRRip' },
  { from: 'Doctor Strange (2016) [1080p] [YTS.AG]',                   to: '12 - Doctor Strange (2016) [1080p] [YTS.AG]' },
  { from: 'Guardians.of.the.Galaxy.Vol.2.2017.1080p.BluRay',          to: '13 - Guardians.of.the.Galaxy.Vol.2.2017.1080p.BluRay' },
  { from: 'Crazy4TV.com - Spider-Man.Homecoming.2017',                to: '14 - Crazy4TV.com - Spider-Man.Homecoming.2017' },
  { from: '08 - Thor.Ragnarok.2017.1080p.BluRay.DDP5.1',             to: '15 - Thor.Ragnarok.2017.1080p.BluRay.DDP5.1' },
  { from: 'Black Panther (2018) [BluRay] [1080p] [YTS.AM]',          to: '16 - Black Panther (2018) [BluRay] [1080p] [YTS.AM]' },
  { from: '09 - Avengers Infinity War (2018) [BluRay]',              to: '17 - Avengers Infinity War (2018) [BluRay]' },
  { from: '10 - Ant-Man And The Wasp (2018) [BluRay]',               to: '18 - Ant-Man And The Wasp (2018) [BluRay]' },
  { from: 'Captain.Marvel.2019.1080p.BluRay.DDP5.1',                  to: '19 - Captain.Marvel.2019.1080p.BluRay.DDP5.1' },
  { from: '11 - Avengers Endgame (2019) [BluRay]',                   to: '20 - Avengers Endgame (2019) [BluRay]' },
];

// ANSI color codes
const colors = {
  reset:  '\x1b[0m',
  cyan:   '\x1b[36m',
  green:  '\x1b[32m',
  yellow: '\x1b[33m',
  red:    '\x1b[31m',
  gray:   '\x1b[90m',
};

function log(color, msg) {
  console.log(`${colors[color]}${msg}${colors.reset}`);
}

function findFolder(name) {
  // 1. Exact match
  const exactPath = path.join(basePath, name);
  if (fs.existsSync(exactPath)) return exactPath;

  // 2. Partial match (case-insensitive, ignores truncation)
  const keyword = name.replace(/^\d+\s*-\s*/, '').substring(0, 20).toLowerCase();
  const entries = fs.readdirSync(basePath, { withFileTypes: true });
  const match = entries.find(
    (e) => e.isDirectory() && e.name.toLowerCase().includes(keyword)
  );
  return match ? path.join(basePath, match.name) : null;
}

function run() {
  log('cyan', '\n=== Marvel Infinity Saga Folder Renamer (Node.js) ===');
  log('yellow', `Base Path: ${basePath}\n`);

  if (!fs.existsSync(basePath)) {
    log('red', `ERROR: Base path not found: ${basePath}`);
    process.exit(1);
  }

  let success = 0;
  let skipped = 0;
  let errors  = 0;

  for (const item of renameMap) {
    // Same name — nothing to do
    if (item.from === item.to) {
      log('gray', `[SKIP]  ${item.from}`);
      skipped++;
      continue;
    }

    const oldPath = findFolder(item.from);
    if (!oldPath) {
      log('red', `[MISS]  "${item.from}" — folder not found, skipping`);
      errors++;
      continue;
    }

    const newPath = path.join(basePath, item.to);

    try {
      fs.renameSync(oldPath, newPath);
      log('green', `[OK]    "${path.basename(oldPath)}"`);
      log('green', `     -> "${item.to}"`);
      success++;
    } catch (err) {
      log('red', `[ERR]   "${item.from}": ${err.message}`);
      errors++;
    }
  }

  console.log('');
  log('cyan',  '=== Done ===');
  log('green', `Renamed : ${success}`);
  log('gray',  `Skipped : ${skipped}`);
  log('red',   `Errors  : ${errors}`);
  console.log('');
}

run();

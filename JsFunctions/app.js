const usernames = [
  "CoolWinner99",
  "pixelPirate",
  "SuperWINNER",
  "codeNinja",
  "midnightOwl"
];

let i = 0;
while (i < usernames.length) {
  const lower = usernames[i].toLowerCase();

  if (lower.includes("winner")) {
    console.log("We have a winner " + usernames[i]);
  }

  i++;
}

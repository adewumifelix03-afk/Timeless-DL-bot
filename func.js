// myfunc.js
const fs = require("fs");
const axios = require("axios");
const crypto = require("crypto");

// Delayed
exports.sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

exports.getTime = () => {
  return new Date().toLocaleString("id-ID", {
    timeZone: "Asia/Jakarta"
  });
};

exports.runtime = (seconds) => {
  seconds = Number(seconds);
  const d = Math.floor(seconds / (3600*24));
  const h = Math.floor(seconds % (3600*24) / 3600);
  const m = Math.floor(seconds % 3600 / 60);
  const s = Math.floor(seconds % 60);

  return `${d} Hari ${h} Jam ${m} Menit ${s} Detik`;
};

// Cek Admin
exports.isAdmin = async (ctx) => {
  try {
    const member = await ctx.getChatMember(ctx.from.id);
    return ["administrator", "creator"].includes(member.status);
  } catch {
    return false;
  }
};

let file = require.resolve(__filename)
fs.watchFile(file, () => {
  fs.unwatchFile(file)
  console.log(chalk.redBright(`Update ${__filename}`))
  delete require.cache[file]
  require(file)
})
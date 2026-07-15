const { ytmp3 } = require("ruhend-scraper");
const btch = require("btch-downloader");

async function test() {
  console.log("testing ruhend ytmp3");
  try {
     let res = await ytmp3("https://www.youtube.com/watch?v=kJQP7kiw5Fk");
     console.log("ruhend res:", res);
  } catch (e) { console.error(e); }
  
  console.log("testing btch yts");
  try {
     let res2 = await btch.yts("despacito");
     console.log("btch yts:", res2.result.videos[0].title);
  } catch(e) { console.error(e); }
  
  console.log("testing btch youtube");
  try {
     let res3 = await btch.youtube("https://www.youtube.com/watch?v=kJQP7kiw5Fk");
     console.log("btch youtube mp3:", res3.mp3);
  } catch(e) { console.error(e); }
}
test();

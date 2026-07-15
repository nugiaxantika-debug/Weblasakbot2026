const axios = require("axios");
const fs = require("fs");
const yt = require("@vreden/youtube_scraper");
const { execSync } = require("child_process");

async function test() {
  try {
     let ytDownload = await yt.ytmp3("https://www.youtube.com/watch?v=kJQP7kiw5Fk");
     console.log("download url:", ytDownload.download.url);
     const { data } = await axios.get(ytDownload.download.url, { responseType: 'arraybuffer' });
     fs.writeFileSync("test_download.raw", data);
     execSync("file test_download.raw", { stdio: 'inherit' });
     
     // try converting to standard mp3
     execSync("ffmpeg -y -i test_download.raw -c:a libmp3lame -b:a 128k test_fixed.mp3", { stdio: 'inherit' });
     console.log("Fixed mp3 size:", fs.statSync("test_fixed.mp3").size);
  } catch(e) { console.error("error:", e.message); }
}
test();

// Falcon News — আজকের তারিখ (বাংলায়) ও বছর
(function () {
  var bn = ["০","১","২","৩","৪","৫","৬","৭","৮","৯"];
  function toBn(n) { return String(n).replace(/\d/g, function (d) { return bn[d]; }); }
  var days = ["রবিবার","সোমবার","মঙ্গলবার","বুধবার","বৃহস্পতিবার","শুক্রবার","শনিবার"];
  var months = ["জানুয়ারি","ফেব্রুয়ারি","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টেম্বর","অক্টোবর","নভেম্বর","ডিসেম্বর"];
  var now = new Date();
  var el = document.getElementById("today");
  if (el) {
    el.textContent = "ঢাকা, " + days[now.getDay()] + ", " +
      toBn(now.getDate()) + " " + months[now.getMonth()] + " " + toBn(now.getFullYear());
  }
  var y = document.getElementById("year");
  if (y) y.textContent = now.getFullYear();
})();

// হট নিউজ টিকার: সর্বশেষ ৫টি শিরোনাম পর্যায়ক্রমে (news-data.js থেকে)
(function () {
  var track = document.getElementById("tick-track");
  if (!track) return;
  var all = window.FALCON_LATEST_HEADLINES || [];
  var latest5 = all.map(function (h) {
    return typeof h === "string" ? { title: h } : h;
  }).filter(function (h) { return h && h.title && String(h.title).trim(); }).slice(0, 5);
  if (!latest5.length) return;
  track.innerHTML = "";
  // নিরবচ্ছিন্ন ঘূর্ণনের জন্য একই ৫টি দুইবার বসানো হয় (CSS -50% পর্যন্ত সরে)
  latest5.concat(latest5).forEach(function (item, i) {
    var s = document.createElement(item.url ? "a" : "span");
    if (item.url) s.href = item.url;
    s.textContent = item.title;
    if (i >= latest5.length) {
      s.setAttribute("aria-hidden", "true");
      if (item.url) s.tabIndex = -1;
    }
    track.appendChild(s);
  });
  // শিরোনাম যত বেশি, ঘূর্ণন তত ধীর — পড়ার সময় যেন থাকে
  track.style.animationDuration = Math.max(24, latest5.length * 9) + "s";
})();

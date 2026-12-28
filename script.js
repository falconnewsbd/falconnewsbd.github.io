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

const suspiciousKeywords = [
    "shocking","miracle","breaking","exposed","you won't believe",
    "cure","secret","scam","leaked","urgent","alert"
];

const fakeSources = [
    "fakenews.com","rumourhub.net","media-leaks.info","shockingdaily.org"
];

const trustedSources = [
    "bbc.com","reuters.com","thehindu.com",
    "indiatoday.in","ndtv.com"
];

function analyzeText() {
    const text = document.getElementById("newsText").value.toLowerCase();

    let keywordHits = suspiciousKeywords.filter(k => text.includes(k)).length;
    let fakeHits = fakeSources.filter(s => text.includes(s)).length;
    let trustedHits = trustedSources.filter(s => text.includes(s)).length;

    let score = (keywordHits * 10) + (fakeHits * 15) - (trustedHits * 10);
    if (score < 0) score = 0;

    let verdict = "";
    if (score >= 40) verdict = "❌ Likely Fake";
    else if (score >= 15) verdict = "⚠️ Suspicious";
    else verdict = "✔️ Likely Real";

    document.getElementById("result").classList.remove("hidden");
    document.getElementById("score").textContent = "Risk Score: " + score;
    document.getElementById("verdict").textContent = verdict;
}

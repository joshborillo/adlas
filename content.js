console.log("Replacing:", adElement, adElement.className, adElement.id);
//console.log("adlas loaded");

const poem = `
A Pause for Thought

Not all moments need to sell
Some are meant to gently dwell.
Breathe, reflect, enjoy this space,
Learning grows at its own pace.
`;

function findAdElement() {
    return document.querySelectorAll(`
        iframe[src*="doubleclick"],
        iframe[src*="ads"],
        iframe[src*="googlesyndication"],
        div[id^="google_ads"],
        div[class*="ads-"],
        div[is*="ad-"],
        aside[class*="advert"]
    `);
}

function replaceAd(adElement) {
    console.log("Candidate element:", adElement);
    
    if (adElement.closest("nav")) {
        console.log("Skipped: nav");
        return;
    }

    const rect = adElement.getBoundingClientRect();
    if (rect.width < 200 || rect.height < 100) {
        console.log("Skipped: too small");
        return;
    }
    const text = adElement.innerText.toLowerCase();
    if(!text.includes("ad") && !text.includes("sponsored")) {
        console.log("Skipped: no ad text");
        return;
    }

    if (adElement.querySelector("canvas, svg")) {
        console.log("Skipped: interactive content");
        return;
    }

    const replacement = document.createElement("div");

    replacement.innerText = poem;
    replacement.style.padding = "16px";
    replacement.style.border = "1px solid #ccc";
    replacement.style.background = "#f9f9f9";
    replacement.style.fontFamily = "serif";
    replacement.style.whiteSpace = "pre-wrap";

    adElement.replaceWith(replacement);
}

function runAdReplacement() {
    const ads = findAdElement();
    ads.forEach(replaceAd);
}

runAdReplacement();
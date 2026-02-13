// ==UserScript==
// @name        Clear YouTube Share URLs
// @namespace   Violentmonkey Scripts
// @icon        https://www.youtube.com/favicon.ico
// @version     1.1
// @author      exosZoldyck
// @description Removes the unnecessary tracking URL parameters at the end of YouTube's Share URLs
// @supportURL
// @license
// @match       http*://*.youtube.com/*
// @match       http*://www.youtube-nocookie.com/*
// @match       http*://m.youtube.com/*
// @match       http*://music.youtube.com/*
// @grant       none
// @downloadURL
// @updateURL
// @supportURL
// ==/UserScript==

(function () {

    const clearYouTubeShareURL_Interval = setInterval(() => {
        if (document.getElementById('share-url') == undefined) return;

        const shareURLInputElement = document.getElementById('share-url');
        let shareURLString = shareURLInputElement.value;

        if (!shareURLString.includes('?')) return;

        if (shareURLString.includes('si=')) {
            let shareURLString_Array = shareURLString.split("si=");

            if (shareURLString_Array[1].includes("&")) {
                shareURLString = shareURLString_Array[0];
                shareURLString += shareURLString_Array[1].substr(shareURLString_Array[1].indexOf("&") + 1);
            }
            else {
                shareURLString = shareURLString_Array[0].substr(0, shareURLString_Array[0].length - 1);
            }

            shareURLInputElement.value = shareURLString;
        }
    }, 250);

})();
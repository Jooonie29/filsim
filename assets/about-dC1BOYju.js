import{a as e}from"./stats-BlEc0Nme.js";import{i as t,o as n}from"./dom-B5G002NE.js";import{r}from"./bag-CHW5TzeJ.js";var i={publisher:``,contact:``,updated:`31 December 2026`},a=`# Help

## Is my life saved?

Yes, by itself, after every choice and whenever you leave the game. You can close it at any time. On the title you press Continue.

## My life is gone

A life is kept on the phone it was lived on. It does not move to another phone by itself, and it goes when the app is deleted. An update does not touch it.

## It is slow, or the phone gets warm

Open the settings, then Graphics, and choose a lighter picture. Close other apps, and take the phone out of its cover if it feels hot.

## There is no sound

Look at the volume in the settings. On an iPhone, look at the switch on its side too. If headphones came out while you were playing, the game keeps quiet on purpose: move the volume in the settings, or plug them in again.

## The words are too small

In the settings you can make the text larger.

## Where do the names, the towns and the customs come from?

From the Philippines. The glossary on the title explains the words. If we got something wrong about your province, please tell us: that is the best mail we get.

## Write to us

{contact}

Please say which phone you have, and what you were doing when it went wrong. A picture of the screen helps a lot.
`,o=`# Privacy

This is about FilSim, the game: the app for Android and for iPhone and iPad. Last changed: {updated}.

## In short

FilSim collects nothing about you. There is no account, no advertising, no counting of visitors, no tracking and nothing to buy. The game does not send anything about you or your life in it to us or to anybody else.

## What stays on your phone

- The life you are living, so that you can go on tomorrow
- The Life Book, with the lives that are over
- Your settings
- The photos you take inside the game. They are pictures of the game, never of you: FilSim has no use for your camera
- The names you type for people in the game

All of this is kept on your phone, in the part of it that belongs to the app. We cannot see it. If your phone makes a backup of its apps, with Google or with Apple, a copy may be in that backup. That is between you and them, and you can turn it off in the settings of your phone.

## How to delete it

Delete the app, and everything above is gone from the phone. Starting a new life replaces the old one. If your phone keeps backups, look there too.

## What the app may do

FilSim plays without the internet. It asks for nothing: not for your place, your contacts, your camera, your microphone or your photos. On Android the list of permissions shows access to the internet, because the frame that the game runs in needs it. If you press a link in the credits, your browser opens that page, and the rules of that page count there.

## Children

We collect nothing from anybody, whatever their age. So there is nothing about a child that we could keep, show or sell.

## The stores

You get the app from Google Play or from the App Store. Google and Apple know that you did, under their own rules. They show us numbers, such as how many people have the game, and reports about crashes from phones whose owners have agreed to that. Those do not tell us who you are.

## If this changes

If a later version ever does more than this, we will say so here first, and in the game.

## Questions

{contact}
`,s=/\[([^\]]+)\]\(((?:https?:\/\/|mailto:)(?:[^\s()]|\([^\s()]*\))+)\)/g;function c(e){let t=e=>e.replace(/`([^`]+)`/g,`$1`).replace(/(^|[\s(])\*([^*]+)\*/g,`$1$2`),n=[],r=0;for(let i of e.matchAll(s))i.index>r&&n.push(t(e.slice(r,i.index))),n.push({text:t(i[1]),to:i[2]}),r=i.index+i[0].length;return r<e.length&&n.push(t(e.slice(r))),n}function l(e){let t=[],n=!1;for(let r of e.split(/\r?\n/)){let e=r.trim(),i=t.at(-1);if(!e){n=!1;continue}let a=/^(#+) (.*)$/.exec(e),o=/^- (.*)$/.exec(e);a?t.push({is:a[1].length===1?`h1`:`h2`,bits:c(a[2])}):o?i?.is===`list`?i.items.push(c(o[1])):t.push({is:`list`,items:[c(o[1])]}):n&&i?.is===`p`?i.bits.push(` `,...c(e)):t.push({is:`p`,bits:c(e)}),n=!a}return t}var u=(e,t,n=`The address to write to stands on the page where you got the game.`)=>e.replaceAll(`{updated}`,t.updated).replaceAll(`{contact}`,t.contact?`${t.publisher?`${t.publisher}: `:``}[${t.contact}](mailto:${t.contact})`:n),d=e=>e.map(e=>typeof e==`string`?document.createTextNode(e):t(`a`,{href:e.to,target:`_blank`,rel:`noopener noreferrer`},document.createTextNode(e.text))),f=e=>e.filter(e=>e.is!==`h1`).map(e=>e.is===`list`?t(`ul`,{},e.items.map(e=>t(`li`,{},d(e)))):t(e.is===`p`?`p`:`h3`,{},d(e.bits))),p=`# Privacy

Your life, names, Life Book, photos and settings stay in this browser. FilSim has no account or advertising.

## Optional gameplay stats

If you choose Share stats, we use a random browser ID to estimate how many people play and return. We count starts, resumes, the town in the game, active seconds, the day in Manila and reaching the age-18 summary. Each play session gets a separate random ID. We do not send names, seeds, photos, precise location or save contents.

Cloudflare hosts the site and processes network requests, including IP addresses. Our stats database keeps a hash of the browser ID and play records for a rolling 90 days, with older records cleared as new reports arrive. We use these counts to improve the game.

## Your choice

Choose Settings, then Controls, to turn sharing off at any time. This stops reports and forgets the browser ID. Previously counted play stays until it expires. With Do Not Track or Global Privacy Control turned on, sharing stays off.

{contact}`;function m(s,c){let d=f(l(u(c===`privacy`?e?p:o:a,i)));return new Promise(e=>s.as(`credits`,()=>s.overlay(`wide`,[],t(`div`,{class:`pagehead`},t(`h2`,{},n(c===`privacy`?`aboutPrivacy`:`aboutHelp`)),r({sound:e=>s.sfx(e)},e)),t(`div`,{class:`about`,tabindex:0},d),s.btn(n(`aboutBack`),e,`main`,!0))))}export{m as about};
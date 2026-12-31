import{i as e,o as t}from"./dom-AjAQvD77.js";import{r as n}from"./bag-BzBrTp5C.js";var r={publisher:``,contact:``,updated:`31 December 2026`},i=`# Help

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
`,a=`# Privacy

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
`,o=/\[([^\]]+)\]\(((?:https?:\/\/|mailto:)(?:[^\s()]|\([^\s()]*\))+)\)/g;function s(e){let t=e=>e.replace(/`([^`]+)`/g,`$1`).replace(/(^|[\s(])\*([^*]+)\*/g,`$1$2`),n=[],r=0;for(let i of e.matchAll(o))i.index>r&&n.push(t(e.slice(r,i.index))),n.push({text:t(i[1]),to:i[2]}),r=i.index+i[0].length;return r<e.length&&n.push(t(e.slice(r))),n}function c(e){let t=[],n=!1;for(let r of e.split(/\r?\n/)){let e=r.trim(),i=t.at(-1);if(!e){n=!1;continue}let a=/^(#+) (.*)$/.exec(e),o=/^- (.*)$/.exec(e);a?t.push({is:a[1].length===1?`h1`:`h2`,bits:s(a[2])}):o?i?.is===`list`?i.items.push(s(o[1])):t.push({is:`list`,items:[s(o[1])]}):n&&i?.is===`p`?i.bits.push(` `,...s(e)):t.push({is:`p`,bits:s(e)}),n=!a}return t}var l=(e,t,n=`The address to write to stands on the page where you got the game.`)=>e.replaceAll(`{updated}`,t.updated).replaceAll(`{contact}`,t.contact?`${t.publisher?`${t.publisher}: `:``}[${t.contact}](mailto:${t.contact})`:n),u=t=>t.map(t=>typeof t==`string`?document.createTextNode(t):e(`a`,{href:t.to,target:`_blank`,rel:`noopener noreferrer`},document.createTextNode(t.text))),d=t=>t.filter(e=>e.is!==`h1`).map(t=>t.is===`list`?e(`ul`,{},t.items.map(t=>e(`li`,{},u(t)))):e(t.is===`p`?`p`:`h3`,{},u(t.bits)));function f(o,s){let u=d(c(l(s===`privacy`?a:i,r)));return new Promise(r=>o.as(`credits`,()=>o.overlay(`wide`,[],e(`div`,{class:`pagehead`},e(`h2`,{},t(s===`privacy`?`aboutPrivacy`:`aboutHelp`)),n({sound:e=>o.sfx(e)},r)),e(`div`,{class:`about`,tabindex:0},u),o.btn(t(`aboutBack`),r,`main`,!0))))}export{f as about};
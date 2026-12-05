import { $ } from './dom.js';
// Ping ticker + daily modifier.

import { DAILY_BUFFS as buffs } from '../data/dailyBuffs.js';
/* ---------- Ping + daily modifier ---------- */
setInterval(function(){ $("pingVal").textContent= 9+Math.floor(Math.random()*14); }, 4000);
export let days=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
export let di=new Date().getDay();
$("buffDay").textContent=days[di].toUpperCase();
$("buffTitle").innerHTML=buffs[di][0]; $("buffText").textContent=buffs[di][1];

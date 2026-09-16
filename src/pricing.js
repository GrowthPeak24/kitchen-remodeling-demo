import {config} from './config.js';
export function sizeError(value){if(String(value).trim()==='' || !Number.isFinite(Number(value)))return 'Enter your kitchen size to see an estimate.';if(Number(value)<config.minSize || Number(value)>config.maxSize)return `Enter a size between ${config.minSize} and ${config.maxSize} sq ft.`;return '';}
export function estimate(size,selection){if(sizeError(size))return null;const multiplier=config.groups.reduce((n,g)=>{const option=g.options.find(o=>o.id===selection[g.id]);if(!option)throw new Error('Unknown finish');return n*option.multiplier;},1);const total=Number(size)*config.basePrice*multiplier;return {low:Math.round(total*(1-config.rangePercent)),high:Math.round(total*(1+config.rangePercent)),currency:config.currency};}
export const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:config.currency,maximumFractionDigits:0}).format(n);
export const rangeText=r=>r?`${money(r.low)}–${money(r.high)}`:'Add your kitchen size';

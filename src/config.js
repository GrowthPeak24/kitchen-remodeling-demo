export const config = {
  basePrice: 175, minSize: 30, maxSize: 1500, rangePercent: 0.10, currency: 'USD', defaultSize: 200,
  presets: [{label:'Under 100',value:80},{label:'100–200',value:150},{label:'200–300',value:250},{label:'300–400',value:350},{label:'400+',value:450}],
  groups: [
    {id:'cabinet',name:'Cabinet Finish',options:[{id:'white',name:'Classic White',multiplier:1,color:'#e9e8e1',texture:'paint'},{id:'oak',name:'Natural Oak',multiplier:1.12,color:'#bd9970',texture:'wood'},{id:'charcoal',name:'Charcoal Modern',multiplier:1.18,color:'#444b49',texture:'paint'}]},
    {id:'countertop',name:'Countertop',options:[{id:'quartz',name:'Quartz White',multiplier:1,color:'#f0f0ea',texture:'quartz'},{id:'concrete',name:'Concrete Grey',multiplier:1.08,color:'#a9aaa5',texture:'stone'},{id:'marble',name:'Calacatta Marble',multiplier:1.25,color:'#eeece5',texture:'marble'}]},
    {id:'floor',name:'Flooring',options:[{id:'oak',name:'Light Oak',multiplier:1,color:'#c6aa83',texture:'wood'},{id:'walnut',name:'Warm Walnut',multiplier:1.15,color:'#795640',texture:'wood'},{id:'stone',name:'Stone Grey',multiplier:1.10,color:'#a4a8a4',texture:'stone'}]}
  ],
  imageTemplate: '/images/kitchen/kitchen-{cabinet}-{countertop}-{floor}.webp',
  imageOverrides: {},
  disclaimer: 'Estimated range based on your kitchen size and selected finishes. Final pricing depends on layout, materials, labor, demolition and site conditions.'
};
export const initialSelection = Object.fromEntries(config.groups.map(g=>[g.id,g.options[0].id]));
export function imagePath(s){const key=`${s.cabinet}-${s.countertop}-${s.floor}`;return config.imageOverrides[key] || config.imageTemplate.replace(/\{(\w+)\}/g,(_,id)=>s[id]);}
export const combinations = config.groups.reduce((rows,g)=>rows.flatMap(row=>g.options.map(o=>({...row,[g.id]:o.id}))),[{}]);

/* [create-plugin] version: 7.7.0 */
/* [create-plugin] plugin: asimzulfiqar-customdashboardlist-panel@1.0.3 */
define(["@emotion/css","@grafana/data","@grafana/runtime","@grafana/ui","react"],(e,t,a,r,o)=>(()=>{"use strict";var n={89(t){t.exports=e},781(e){e.exports=t},531(e){e.exports=a},7(e){e.exports=r},959(e){e.exports=o}},i={};function l(e){var t=i[e];if(void 0!==t)return t.exports;var a=i[e]={exports:{}};return n[e](a,a.exports,l),a.exports}l.n=e=>{var t=e&&e.__esModule?()=>e.default:()=>e;return l.d(t,{a:t}),t},l.d=(e,t)=>{for(var a in t)l.o(t,a)&&!l.o(e,a)&&Object.defineProperty(e,a,{enumerable:!0,get:t[a]})},l.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),l.r=e=>{"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})};var s={};l.r(s),l.d(s,{plugin:()=>P});var d=l(781),c=l(959),p=l.n(c),m=l(89),u=l(7);function g(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}function h(e,t){return t=null!=t?t:{},Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):function(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),a.push.apply(a,r)}return a}(Object(t)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(t,a))}),e}function b(e,t="de-grouped",a=0,r=""){if(null==e||isNaN(e))return"-";const o=Number(e.toFixed(a));let n;switch(t){case"de-grouped":n=o.toLocaleString("de-DE",{minimumFractionDigits:a,maximumFractionDigits:a});break;case"de-plain":n=o.toString().replace(".",",");break;case"en-grouped":n=o.toLocaleString("en-US",{minimumFractionDigits:a,maximumFractionDigits:a});break;default:n=o.toString()}return r?`${n} ${r}`.trim():n}function f(e,t,a=[]){if(t){const a=e.findIndex(e=>e.name.toLowerCase()===t.toLowerCase()||e.labels&&Object.values(e.labels).some(e=>e.toLowerCase()===t.toLowerCase()));if(-1!==a)return a}for(const t of a){const a=e.findIndex(e=>t.test(e.name)||e.labels&&Object.values(e.labels).some(e=>t.test(e)));if(-1!==a)return a}return-1}function w(){var e,t,a;if("undefined"==typeof window)return"";const r=null===(a=window)||void 0===a||null===(t=a.grafanaBootData)||void 0===t||null===(e=t.settings)||void 0===e?void 0:e.appSubUrl;return r&&"string"==typeof r?r:window.location&&"string"==typeof window.location.pathname&&window.location.pathname.startsWith("/grafana")?"/grafana":""}function y(e,t,a){var r;if(!e||0===e.length)return{rows:[]};const o=t.fieldMappings||{},n=new Map,i=e=>{if(!e)return"";if(a&&(e.includes("$")||e.includes("{"))){const t=a(e);return t!==e?t:""}return""},l=i(o.operatorField),s=i(o.wellIdField),d=(i(o.wellNameField),i(o.betreiberkennzahlField)),c=i(o.authorityNameField),p=i(o.roleField),m=i(o.userNameField);let u=p?p.toLowerCase().includes("admin")?"admin":p.toLowerCase().includes("author")||p.toLowerCase().includes("regulat")?"authority":"operator":void 0,g=c||void 0,h=d||void 0,b=m||void 0;for(const t of e){const e=t.fields;if(!e||0===e.length)continue;const a=t.length,r=f(e,o.wellNameField,[/title/i,/brunnenbezeichnung/i,/brunnen/i,/station/i,/anlage/i,/messstelle/i,/^name$/i]),i=f(e,o.wellIdField,[/well_id/i,/objektkennzahl/i,/id_raw/i,/device_id/i,/station_id/i,/meter_id/i,/^id$/i]),c=f(e,o.operatorField,[/operator/i,/betreiber/i,/company/i,/vendor/i]),p=f(e,o.meterReadingField,[/reading/i,/meter/i,/zaehlerstand/i,/value/i,/total/i]),m=f(e,o.consumption12hField,[/12h/i,/12_h/i,/consumption_12h/i,/letzte_12/i]),w=f(e,o.consumptionYearField,[/year/i,/jahr/i,/annual/i,/gesamt/i]),x=f(e,o.lastSeenField,[/time/i,/timestamp/i,/last_seen/i,/status_time/i]),k=f(e,o.statusField,[/status/i,/online/i]),$=f(e,o.dashboardUidField,[/uid/i,/dashboard/i]),v=f(e,o.betreiberkennzahlField,[/betreiberkennzahl/i,/numerical_id/i,/operator_id/i,/betreiber_id/i,/kennzahl/i,/bzk/i,/account_id/i]),N=f(e,o.authorityNameField,[/authority/i,/regulator/i,/agency/i,/leitstelle/i,/behoerde/i,/amt/i]),E=f(e,o.roleField,[/role/i,/user_role/i,/user_type/i]),D=f(e,o.userNameField,[/user_name/i,/username/i,/^user$/i,/benutzer/i]),S=-1!==r||-1!==c;for(let t=0;t<a;t++){var y;const a=-1!==i?String(null!==(y=e[i].values[t])&&void 0!==y?y:""):s||"",o=-1!==r&&null!=e[r].values[t]?String(e[r].values[t]).trim():"",f=a||o||`row-${t}`;if(!f)continue;if(-1!==r&&!o)continue;let z=n.get(f);if(z||S||!(n.size>0)){if(z||(z={id:a||f,name:o||a||"Messstelle",operator:l||"Allgemein"}),a&&(z.id=a),o&&(z.name=o),-1!==c&&null!=e[c].values[t]&&""!==String(e[c].values[t]).trim()?z.operator=String(e[c].values[t]).trim():!l||z.operator&&"Allgemein"!==z.operator||(z.operator=l),-1!==v&&null!=e[v].values[t]){const a=String(e[v].values[t]).trim();a&&"null"!==a&&"undefined"!==a&&(z.betreiberkennzahl=a,h||(h=a))}else d&&!z.betreiberkennzahl&&(z.betreiberkennzahl=d);if(-1!==p&&null!=e[p].values[t]){const a=Number(e[p].values[t]);isNaN(a)||(z.meterReading=a)}if(-1!==m&&null!=e[m].values[t]){const a=Number(e[m].values[t]);isNaN(a)||(z.consumption12h=a)}if(-1!==w&&null!=e[w].values[t]){const a=Number(e[w].values[t]);isNaN(a)||(z.consumptionYear=a)}if(-1!==x&&null!=e[x].values[t]&&(z.lastSeen=e[x].values[t]),-1!==k&&null!=e[k].values[t]){const a=e[k].values[t];"boolean"==typeof a?z.isOnline=a:"number"==typeof a?z.isOnline=1===a:"string"==typeof a&&(z.isOnline="green"===a.toLowerCase()||"online"===a.toLowerCase()||"1"===a)}if(-1!==$&&null!=e[$].values[t]&&(z.dashboardUid=String(e[$].values[t])),-1===N||null==e[N].values[t]||g||(g=String(e[N].values[t])),-1!==D&&null!=e[D].values[t]&&!b){const a=String(e[D].values[t]).trim();a&&(b=a)}if(-1!==E&&null!=e[E].values[t]&&!u){const a=String(e[E].values[t]).toLowerCase();a.includes("admin")?u="admin":a.includes("author")||a.includes("regulat")||a.includes("supervis")?u="authority":(a.includes("operat")||a.includes("client")||a.includes("user"))&&(u="operator")}n.set(f,z)}}}const x=(null!==(r=t.excludedOperators)&&void 0!==r?r:"Hauptbetreiber").split(",").map(e=>e.trim().toLowerCase()).filter(Boolean),$=Array.from(n.values()).filter(e=>!(e=>{if(!e)return!1;const t=e.toLowerCase();return x.some(e=>t.includes(e))})(e.operator||"")).map(e=>{var r,o,n;const i=e.id||"unbekannt",s=e.name||i,c=e.operator||l||"Allgemein",p=function(e,t=24){if(!e)return{isOnline:!1,relativeText:"Keine Daten empfangen",formattedDate:"-"};let a="number"==typeof e?e:new Date(e).getTime();if(isNaN(a)||a<=0)return{isOnline:!1,relativeText:"Ungültiger Zeitstempel",formattedDate:"-"};a<1e11?a*=1e3:a>1e14&&(a=Math.floor(a/1e6));const r=Date.now()-a,o=r/36e5,n=o>=-1&&o<=t,i=new Date(a).toLocaleString("de-DE",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"});let l="";l=o<1?`Vor ${Math.max(1,Math.round(r/6e4))} Min.`:o<24?`Vor ${Math.round(o)} Std.`:`Vor ${Math.round(o/24)} Tag(en) (Kein Empfang > ${t}h)`;return{isOnline:n,relativeText:l,formattedDate:i}}(e.lastSeen,t.freshnessHoursThreshold||24),m=void 0!==e.isOnline?e.isOnline:p.isOnline,u=function(e,t,a,r){var o,n,i,l,s;let d=(null===(o=a.wellLinks)||void 0===o?void 0:o.wellUrlPattern)||"/d/${dashboardUid}?var-GroupWells=$__all&from=${from}&to=${to}";r&&(d=r(d));const c=t||(r?r((null===(n=a.wellLinks)||void 0===n?void 0:n.targetDashboardUid)||""):null===(i=a.wellLinks)||void 0===i?void 0:i.targetDashboardUid)||"",p=encodeURIComponent((null===(l=a.wellLinks)||void 0===l?void 0:l.defaultTimeFrom)||"now-5d"),m=encodeURIComponent((null===(s=a.wellLinks)||void 0===s?void 0:s.defaultTimeTo)||"now");let u=d.replace(/\${wellId}/g,encodeURIComponent(e)).replace(/\${id_raw}/g,encodeURIComponent(e)).replace(/\${id}/g,encodeURIComponent(e)).replace(/\${dashboardUid}/g,encodeURIComponent(c)).replace(/\${from}/g,p).replace(/\${to}/g,m);const g=w();return g&&u.startsWith("/")&&!u.startsWith(g)&&(u=`${g}${u}`),u}(i,e.dashboardUid||"",t,a);return{id:i,name:s,operator:c,betreiberkennzahl:e.betreiberkennzahl||d,meterReading:null!==(r=e.meterReading)&&void 0!==r?r:null,consumption12h:null!==(o=e.consumption12h)&&void 0!==o?o:null,consumptionYear:null!==(n=e.consumptionYear)&&void 0!==n?n:null,lastSeen:e.lastSeen,lastSeenFormatted:p.formattedDate,isOnline:m,dashboardUid:e.dashboardUid,targetUrl:u}});return{rows:k($),detectedRole:u,detectedAuthority:g,detectedBetreiberkennzahl:h,detectedUserName:b}}const x=e=>(e||"").replace(/[\u200B-\u200D\uFEFF]/g,"").trim();function k(e){return[...e].sort((e,t)=>{const a=x(e.name).localeCompare(x(t.name),"de-DE",{numeric:!0,sensitivity:"base"});return 0!==a?a:x(e.id).localeCompare(x(t.id),"de-DE",{numeric:!0,sensitivity:"base"})})}function $(e,t){const a=new Map,r=(null!=t?t:"Hauptbetreiber").split(",").map(e=>e.trim().toLowerCase()).filter(Boolean),o=e=>{if(!e)return!1;const t=e.toLowerCase();return r.some(e=>t.includes(e))};for(const t of e){const e=t.operator||"Allgemein";if(o(e))continue;let r=a.get(e);r||(r={operatorName:e,betreiberkennzahl:t.betreiberkennzahl,wells:[],totalConsumption12h:0,totalConsumptionYear:0,onlineCount:0,offlineCount:0},a.set(e,r)),r.wells.push(t),t.betreiberkennzahl&&!r.betreiberkennzahl&&(r.betreiberkennzahl=t.betreiberkennzahl),t.consumption12h&&(r.totalConsumption12h+=t.consumption12h),t.consumptionYear&&(r.totalConsumptionYear+=t.consumptionYear),t.isOnline?r.onlineCount+=1:r.offlineCount+=1}return Array.from(a.values()).map(e=>h(function(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{},r=Object.keys(a);"function"==typeof Object.getOwnPropertySymbols&&(r=r.concat(Object.getOwnPropertySymbols(a).filter(function(e){return Object.getOwnPropertyDescriptor(a,e).enumerable}))),r.forEach(function(t){g(e,t,a[t])})}return e}({},e),{wells:k(e.wells)})).sort((e,t)=>e.operatorName.localeCompare(t.operatorName,"de-DE",{numeric:!0,sensitivity:"base"}))}const v=[{id:"FL-101",name:"Einspeisestation Node-Alpha (FL-101)",operator:"Stadtwerke Sektor Nord (GmbH)",betreiberkennzahl:"OPS-DE-1044",meterReading:245890,consumption12h:124,consumptionYear:245890,lastSeen:Date.now()-54e5,lastSeenFormatted:new Date(Date.now()-54e5).toLocaleString("de-DE"),isOnline:!0,targetUrl:"/d/telemetry-detail?var-device_id=FL-101&from=now-7d&to=now"},{id:"FL-102",name:"Druckminderstation Beta (FL-102)",operator:"Stadtwerke Sektor Nord (GmbH)",betreiberkennzahl:"OPS-DE-1044",meterReading:68420,consumption12h:35,consumptionYear:68420,lastSeen:Date.now()-1368e4,lastSeenFormatted:new Date(Date.now()-1368e4).toLocaleString("de-DE"),isOnline:!0,targetUrl:"/d/telemetry-detail?var-device_id=FL-102&from=now-7d&to=now"},{id:"FL-103",name:"Verteilerknoten Nord 03 (FL-103)",operator:"Stadtwerke Sektor Nord (GmbH)",betreiberkennzahl:"OPS-DE-1044",meterReading:512300,consumption12h:0,consumptionYear:512300,lastSeen:Date.now()-288e5,lastSeenFormatted:new Date(Date.now()-288e5).toLocaleString("de-DE"),isOnline:!0,targetUrl:"/d/telemetry-detail?var-device_id=FL-103&from=now-7d&to=now"},{id:"FL-104",name:"Pumpwerk Zentral 04 (FL-104)",operator:"Stadtwerke Sektor Nord (GmbH)",betreiberkennzahl:"OPS-DE-1044",meterReading:389140,consumption12h:null,consumptionYear:389140,lastSeen:Date.now()-1224e5,lastSeenFormatted:new Date(Date.now()-1224e5).toLocaleString("de-DE"),isOnline:!1,targetUrl:"/d/telemetry-detail?var-device_id=FL-104&from=now-7d&to=now"},{id:"DS-201",name:"Hauptübergabestation Süd (DS-201)",operator:"Industriepark Süd Betriebsgesellschaft",betreiberkennzahl:"OPS-DE-2088",meterReading:780450,consumption12h:210,consumptionYear:780450,lastSeen:Date.now()-24e5,lastSeenFormatted:new Date(Date.now()-24e5).toLocaleString("de-DE"),isOnline:!0,targetUrl:"/d/telemetry-detail?var-device_id=DS-201&from=now-7d&to=now"},{id:"DS-202",name:"Kühlkreislaufmesspunkt 02 (DS-202)",operator:"Industriepark Süd Betriebsgesellschaft",betreiberkennzahl:"OPS-DE-2088",meterReading:142800,consumption12h:45,consumptionYear:142800,lastSeen:Date.now()-1872e5,lastSeenFormatted:new Date(Date.now()-1872e5).toLocaleString("de-DE"),isOnline:!1,targetUrl:"/d/telemetry-detail?var-device_id=DS-202&from=now-7d&to=now"},{id:"SP-301",name:"Speicherbecken Zulauf 01 (SP-301)",operator:"Energie- & Wasserverbund West",betreiberkennzahl:"OPS-DE-3099",meterReading:94600,consumption12h:18,consumptionYear:94600,lastSeen:Date.now()-9e6,lastSeenFormatted:new Date(Date.now()-9e6).toLocaleString("de-DE"),isOnline:!0,targetUrl:"/d/telemetry-detail?var-device_id=SP-301&from=now-7d&to=now"}];var N=l(531);const E=({options:e,isAuthority:t,detectedRole:a,detectedAuthority:r,detectedBetreiberkennzahl:o,detectedUserName:n,operatorName:i,currentUsername:l,isNarrow:s=!1})=>{var d,c,m,g;const h=(0,u.useStyles2)(D);if(!e.header.showHeader)return null;const b=e.header.headerTitle,f="admin"===a,w=e=>{if(!e)return!0;const t=e.replace(/['"]/g,"").trim();return!t||(!!/^\d+$/.test(t)||!(!t.includes("${")&&!t.includes("__user")))},y=(null===N.config||void 0===N.config||null===(c=N.config.bootData)||void 0===c||null===(d=c.user)||void 0===d?void 0:d.name)||(null===N.config||void 0===N.config||null===(g=N.config.bootData)||void 0===g||null===(m=g.user)||void 0===m?void 0:m.login),x=(e.header.userName||"").trim(),k=w(n)?void 0:n,$=w(x)?void 0:x,v=w(y)?void 0:y,E=k||(!t&&i?i:void 0)||v||$||i||l||(f?"Administrator":"Benutzer"),S=(e.header.authorityName||"").trim(),z=S&&"Zentrale Netzleitstelle"!==S&&!S.includes("${")?S:void 0,O=r||z,L=(e.header.betreiberkennzahl||"").trim(),C=L&&"OPS-DE-1044"!==L&&!L.includes("${")?L:void 0,T=o||C,M=t&&!f&&O&&"All Authorities"!==O;return p().createElement("div",{className:h.container},b&&"Smart Utility & Grid Operations"!==b&&p().createElement("div",{className:s?h.titleRowNarrow:h.titleRow},p().createElement("div",{className:h.titleGroup},p().createElement("div",{className:h.titleTextWrapper},p().createElement("h1",{className:s?h.mainTitleNarrow:h.mainTitle},b)))),p().createElement("div",{className:h.welcomeCard},p().createElement("div",{className:h.welcomeText},t?p().createElement("div",{className:h.greetingLine},p().createElement("span",{className:h.welcomeTitle},"Willkommen ",E),M&&p().createElement("span",{className:h.authorityTag}," (",O,")")):p().createElement("div",null,p().createElement("div",{className:h.greetingLine},p().createElement("span",{className:h.welcomeTitle},"Willkommen ",E)),T&&p().createElement("div",{className:h.bzkLine},p().createElement("span",{className:h.bzkLabel},"Betreiberkennzahl:")," ",p().createElement("span",{className:h.bzkValue},T))))))},D=e=>({container:m.css`
    display: flex;
    flex-direction: column;
    gap: ${e.spacing(1)};
    margin-bottom: ${e.spacing(1.5)};
  `,titleRow:m.css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: ${e.spacing(1.5)};
    padding-bottom: ${e.spacing(.5)};
  `,titleRowNarrow:m.css`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: ${e.spacing(1)};
    padding-bottom: ${e.spacing(.5)};
  `,titleGroup:m.css`
    display: flex;
    align-items: center;
    gap: ${e.spacing(1.5)};
    width: 100%;
    min-width: 0;
  `,titleTextWrapper:m.css`
    min-width: 0;
    flex: 1;
  `,mainTitle:m.css`
    margin: 0;
    font-size: ${e.typography.h3.fontSize};
    font-weight: ${e.typography.fontWeightBold};
    color: ${e.colors.text.primary};
    line-height: 1.2;
    word-break: break-word;
  `,mainTitleNarrow:m.css`
    margin: 0;
    font-size: 18px;
    font-weight: ${e.typography.fontWeightBold};
    color: ${e.colors.text.primary};
    line-height: 1.25;
    word-break: break-word;
  `,welcomeCard:m.css`
    padding: ${e.spacing(.5)} 0;
    margin-bottom: ${e.spacing(.5)};
    display: inline-flex;
    flex-direction: column;
    border-right: 2px solid ${e.colors.border.medium};
    padding-right: ${e.spacing(3)};
  `,welcomeText:m.css`
    color: ${e.colors.text.primary};
  `,greetingLine:m.css`
    line-height: 1.35;
    word-break: break-word;
  `,welcomeTitle:m.css`
    font-size: clamp(20px, 1.4vw, 26px);
    font-weight: ${e.typography.fontWeightBold};
    color: ${e.colors.text.primary};
  `,authorityTag:m.css`
    font-size: clamp(20px, 1.4vw, 26px);
    font-weight: ${e.typography.fontWeightMedium};
    color: ${e.colors.text.primary};
  `,bzkLine:m.css`
    margin-top: 6px;
    font-size: clamp(15px, 1vw, 18px);
    line-height: 1.4;
    color: ${e.colors.text.primary};
  `,bzkLabel:m.css`
    font-weight: ${e.typography.fontWeightBold};
    color: ${e.colors.text.primary};
  `,bzkValue:m.css`
    font-weight: ${e.typography.fontWeightRegular};
    color: ${e.colors.text.primary};
  `}),S=({wells:e,options:t,showOperatorColumn:a=!1,isNarrow:r=!1})=>{var o,n;const i=(0,u.useStyles2)(z),l=(0,c.useMemo)(()=>k(e),[e]);if(0===l.length)return p().createElement("div",{className:i.emptyState},"Keine Messstellen oder Anlagen für diesen Betreiber gefunden.");const s=null!==(o=t.readingDecimals)&&void 0!==o?o:0,d=null!==(n=t.consumptionDecimals)&&void 0!==n?n:0,m=t.numberFormat||"de-grouped",g=t.wellLinks.openInNewTab;return r?p().createElement("div",{className:i.cardList},l.map(e=>{const r=e.isOnline?`Online: Letzte Datenübertragung am ${e.lastSeenFormatted||"vor kurzem"}`:`Offline: Keine Datenübertragung seit mehr als ${t.freshnessHoursThreshold||24} Stunden! (${e.lastSeenFormatted||"unbekannt"})`;return p().createElement("div",{key:e.id,className:i.mobileCard},p().createElement("div",{className:i.mobileRowTop},p().createElement("a",{href:e.targetUrl,target:g?"_blank":"_self",rel:g?"noopener noreferrer":void 0,className:i.wellLink,title:"Zum Detail-Dashboard"},p().createElement(u.Icon,{name:"link",size:"sm",className:i.linkIcon}),p().createElement("span",{className:i.wellTitle},e.name)),p().createElement(u.Tooltip,{content:r,placement:"top"},p().createElement("span",{className:e.isOnline?i.dotContainerOnline:i.dotContainerOffline},p().createElement("span",{className:e.isOnline?i.dotOnline:i.dotOffline})))),p().createElement("div",{className:i.mobileRowMiddle},p().createElement("div",{className:i.mobileMeterGroup},p().createElement("span",{className:i.mobileLabel},"Zählerstand:"),p().createElement("span",{className:i.mobileValBold},b(e.meterReading,m,s,t.meterReadingUnit||"m³"))),a&&e.operator&&p().createElement("span",{className:i.mobileOperatorTag,title:"Betreiber"},e.operator)),p().createElement("div",{className:i.mobileRowBottom},p().createElement("span",null,"12h: ",p().createElement("strong",null,b(e.consumption12h,m,d,t.consumption12hUnit||"m³"))),p().createElement("span",{className:i.mobileBullet},"•"),p().createElement("span",null,"Jahr: ",p().createElement("strong",null,b(e.consumptionYear,m,d,t.consumptionYearUnit||"m³"))),e.lastSeenFormatted&&"-"!==e.lastSeenFormatted&&p().createElement(p().Fragment,null,p().createElement("span",{className:i.mobileBullet},"•"),p().createElement("span",{className:i.mobileTimestamp,title:"Letzter Datentransfer"},e.lastSeenFormatted))))})):p().createElement("div",{className:i.tableWrapper},p().createElement("table",{className:i.table},p().createElement("thead",null,p().createElement("tr",null,p().createElement("th",{className:i.thWell},"Brunnen"),a&&p().createElement("th",{className:i.thOperator},"Betreiber"),p().createElement("th",{className:i.thNumber},"Letzter Zählerstand"),p().createElement("th",{className:i.thNumber},"Wasserentnahmen letzte 12 Std."),p().createElement("th",{className:i.thNumber},"Entnahme im laufenden Kalenderjahr"),p().createElement("th",{className:i.thStatus},"Funkstatus"))),p().createElement("tbody",null,l.map(e=>{const r=e.isOnline?`Online: Letzte Datenübertragung am ${e.lastSeenFormatted||"vor kurzem"}`:`Offline: Keine Datenübertragung seit mehr als ${t.freshnessHoursThreshold||24} Stunden! (Letzter Stand: ${e.lastSeenFormatted||"unbekannt"})`;return p().createElement("tr",{key:e.id,className:i.row},p().createElement("td",{className:i.tdWell},p().createElement("a",{href:e.targetUrl,target:g?"_blank":"_self",rel:g?"noopener noreferrer":void 0,className:i.wellLink,title:"Zum Detail-Dashboard"},p().createElement(u.Icon,{name:"link",size:"sm",className:i.linkIcon}),p().createElement("span",{className:i.wellTitle},e.name))),a&&p().createElement("td",{className:i.tdOperator},e.operator),p().createElement("td",{className:i.tdNumber},b(e.meterReading,m,s,t.meterReadingUnit||"m³")),p().createElement("td",{className:i.tdNumber},b(e.consumption12h,m,d,t.consumption12hUnit||"m³")),p().createElement("td",{className:i.tdNumber},b(e.consumptionYear,m,d,t.consumptionYearUnit||"m³")),p().createElement("td",{className:i.tdStatus},p().createElement(u.Tooltip,{content:r,placement:"top"},p().createElement("span",{className:e.isOnline?i.dotContainerOnline:i.dotContainerOffline},p().createElement("span",{className:e.isOnline?i.dotOnline:i.dotOffline})))))}))))},z=e=>({tableWrapper:m.css`
    width: 100%;
    overflow-x: auto;
    border: 1px solid ${e.colors.border.weak};
    border-radius: ${e.shape.radius.default};
    background: ${e.colors.background.primary};
    scrollbar-gutter: stable;
    scrollbar-width: thin;
    scrollbar-color: ${e.colors.border.strong} ${e.colors.background.secondary};
    &::-webkit-scrollbar {
      height: 8px;
    }
    &::-webkit-scrollbar-track {
      background: ${e.colors.background.secondary};
      border-radius: 4px;
    }
    &::-webkit-scrollbar-thumb {
      background: ${e.colors.border.strong};
      border-radius: 4px;
    }
    &::-webkit-scrollbar-thumb:hover {
      background: ${e.colors.text.secondary};
    }
  `,table:m.css`
    width: 100%;
    min-width: 680px;
    border-collapse: collapse;
    font-size: clamp(13px, 0.9vw, 15px);
    text-align: left;
  `,thWell:m.css`
    padding: ${e.spacing(.75)} ${e.spacing(1.25)};
    background: ${e.colors.background.secondary};
    color: ${e.colors.text.secondary};
    font-size: clamp(12px, 0.85vw, 14px);
    font-weight: ${e.typography.fontWeightBold};
    border-bottom: 2px solid ${e.colors.border.medium};
    min-width: 220px;
  `,thOperator:m.css`
    padding: ${e.spacing(.75)} ${e.spacing(1.25)};
    background: ${e.colors.background.secondary};
    color: ${e.colors.text.secondary};
    font-size: clamp(12px, 0.85vw, 14px);
    font-weight: ${e.typography.fontWeightBold};
    border-bottom: 2px solid ${e.colors.border.medium};
    min-width: 140px;
  `,thNumber:m.css`
    padding: ${e.spacing(.75)} ${e.spacing(1.25)};
    background: ${e.colors.background.secondary};
    color: ${e.colors.text.secondary};
    font-size: clamp(12px, 0.85vw, 14px);
    font-weight: ${e.typography.fontWeightBold};
    border-bottom: 2px solid ${e.colors.border.medium};
    text-align: right;
    white-space: nowrap;
    min-width: 140px;
  `,thStatus:m.css`
    padding: ${e.spacing(.75)} ${e.spacing(1.25)};
    background: ${e.colors.background.secondary};
    color: ${e.colors.text.secondary};
    font-size: clamp(12px, 0.85vw, 14px);
    font-weight: ${e.typography.fontWeightBold};
    border-bottom: 2px solid ${e.colors.border.medium};
    text-align: center;
    width: 100px;
  `,row:m.css`
    border-bottom: 1px solid ${e.colors.border.weak};
    transition: background 0.15s ease-in-out;
    &:hover {
      background: ${e.colors.action.hover};
    }
  `,tdWell:m.css`
    padding: ${e.spacing(.75)} ${e.spacing(1.25)};
    font-size: clamp(13px, 0.9vw, 15px);
    font-weight: ${e.typography.fontWeightMedium};
  `,tdOperator:m.css`
    padding: ${e.spacing(.75)} ${e.spacing(1.25)};
    font-size: clamp(13px, 0.85vw, 15px);
    color: ${e.colors.text.secondary};
  `,tdNumber:m.css`
    padding: ${e.spacing(.75)} ${e.spacing(1.25)};
    text-align: right;
    font-size: clamp(13px, 0.9vw, 15px);
    font-family: ${e.typography.fontFamilyMonospace};
    font-weight: ${e.typography.fontWeightMedium};
    color: ${e.colors.text.primary};
  `,tdStatus:m.css`
    padding: ${e.spacing(.75)} ${e.spacing(1.25)};
    text-align: center;
  `,wellLink:m.css`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: clamp(13px, 0.9vw, 15px);
    color: ${e.colors.primary.text};
    text-decoration: none;
    cursor: pointer;
    line-height: 1.35;
    &:hover {
      text-decoration: underline;
    }
  `,linkIcon:m.css`
    color: ${e.colors.text.secondary};
    flex-shrink: 0;
  `,wellTitle:m.css`
    word-break: break-word;
  `,dotContainerOnline:m.css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: ${e.colors.success.transparent};
    cursor: help;
    transition: transform 0.15s ease-in-out;
    &:hover {
      transform: scale(1.2);
    }
  `,dotContainerOffline:m.css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: ${e.colors.error.transparent};
    cursor: help;
    transition: transform 0.15s ease-in-out;
    &:hover {
      transform: scale(1.2);
    }
  `,dotOnline:m.css`
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: ${e.colors.success.text};
    box-shadow: 0 0 6px ${e.colors.success.text};
  `,dotOffline:m.css`
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: ${e.colors.error.text};
    box-shadow: 0 0 6px ${e.colors.error.text};
  `,emptyState:m.css`
    padding: ${e.spacing(2)};
    text-align: center;
    color: ${e.colors.text.secondary};
    background: ${e.colors.background.secondary};
    border-radius: ${e.shape.radius.default};
    border: 1px dashed ${e.colors.border.medium};
  `,cardList:m.css`
    display: flex;
    flex-direction: column;
    gap: ${e.spacing(.75)};
    width: 100%;
    box-sizing: border-box;
  `,mobileCard:m.css`
    background: ${e.colors.background.primary};
    border: 1px solid ${e.colors.border.weak};
    border-radius: ${e.shape.radius.default};
    padding: ${e.spacing(.75)} ${e.spacing(1)};
    display: flex;
    flex-direction: column;
    gap: 3px;
    width: 100%;
    box-sizing: border-box;
    overflow: hidden;
    transition: background 0.15s ease-in-out, border-color 0.15s ease-in-out;
    &:hover {
      background: ${e.colors.action.hover};
      border-color: ${e.colors.border.medium};
    }
  `,mobileRowTop:m.css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${e.spacing(1)};
  `,mobileRowMiddle:m.css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${e.spacing(1)};
    margin-top: 1px;
  `,mobileMeterGroup:m.css`
    display: flex;
    align-items: baseline;
    gap: 6px;
  `,mobileLabel:m.css`
    font-size: 11px;
    color: ${e.colors.text.secondary};
  `,mobileValBold:m.css`
    font-size: 14px;
    font-weight: ${e.typography.fontWeightBold};
    font-family: ${e.typography.fontFamilyMonospace};
    color: ${e.colors.text.primary};
  `,mobileOperatorTag:m.css`
    font-size: 11px;
    color: ${e.colors.text.secondary};
    background: ${e.colors.background.secondary};
    border: 1px solid ${e.colors.border.weak};
    border-radius: ${e.shape.radius.pill};
    padding: 1px 6px;
    max-width: 140px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,mobileRowBottom:m.css`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    font-size: 11px;
    color: ${e.colors.text.secondary};
    margin-top: 1px;
    strong {
      color: ${e.colors.text.primary};
      font-family: ${e.typography.fontFamilyMonospace};
      font-weight: ${e.typography.fontWeightMedium};
    }
  `,mobileBullet:m.css`
    color: ${e.colors.text.disabled};
    font-size: 9px;
  `,mobileTimestamp:m.css`
    color: ${e.colors.text.secondary};
    font-size: 11px;
  `});function O(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}function L(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{},r=Object.keys(a);"function"==typeof Object.getOwnPropertySymbols&&(r=r.concat(Object.getOwnPropertySymbols(a).filter(function(e){return Object.getOwnPropertyDescriptor(a,e).enumerable}))),r.forEach(function(t){O(e,t,a[t])})}return e}function C(e,t){return t=null!=t?t:{},Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):function(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),a.push.apply(a,r)}return a}(Object(t)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(t,a))}),e}const T=({groups:e,options:t,isNarrow:a=!1})=>{var r;const o=(0,u.useStyles2)(M),[n,i]=(0,c.useState)(""),l=null!==(r=t.defaultExpandedAccordions)&&void 0!==r&&r,[s,d]=(0,c.useState)(()=>{const t={};for(const a of e)t[a.operatorName]=l;return t}),m=e=>{d(t=>C(L({},t),{[e]:!t[e]}))},g=(0,c.useMemo)(()=>0!==e.length&&e.every(e=>!0===s[e.operatorName]),[e,s]),h=(0,c.useMemo)(()=>{if(!n.trim())return e;const t=n.toLowerCase();return e.map(e=>{const a=e.operatorName.toLowerCase().includes(t),r=e.wells.filter(e=>e.name.toLowerCase().includes(t)||e.id.toLowerCase().includes(t)||e.betreiberkennzahl&&e.betreiberkennzahl.toLowerCase().includes(t));return a?e:r.length>0?C(L({},e),{wells:r}):null}).filter(e=>null!==e)},[e,n]);return p().createElement("div",{className:o.container},p().createElement("div",{className:a?o.actionBarNarrow:o.actionBar},t.searchEnabled&&p().createElement("div",{className:a?o.searchWrapperNarrow:o.searchWrapper},p().createElement(u.Input,{value:n,onChange:e=>i(e.currentTarget.value),placeholder:"Betreiber, Station oder Kennziffer suchen...",prefix:p().createElement(u.Icon,{name:"search"})})),p().createElement("div",{className:a?o.buttonGroupNarrow:o.buttonGroup},p().createElement(u.Tooltip,{content:g?"Alle zuklappen":"Alle aufklappen",placement:"top"},p().createElement(u.Button,{size:"sm",variant:"secondary",onClick:()=>{const t=!g,a={};for(const r of e)a[r.operatorName]=t;d(a)},icon:g?"angle-double-up":"angle-double-down","aria-label":g?"Alle zuklappen":"Alle aufklappen",title:g?"Alle zuklappen":"Alle aufklappen"})))),0===h.length?p().createElement("div",{className:o.emptySearch},'Keine Messstellen oder Betreiber gefunden für "',n,'".'):p().createElement("div",{className:o.groupList},h.map(e=>{var r,n;const i=null!==(r=s[e.operatorName])&&void 0!==r?r:l,d=null!==(n=t.consumptionDecimals)&&void 0!==n?n:0,c=t.numberFormat||"de-grouped";return p().createElement("div",{key:e.operatorName,className:a?o.groupCardMobile:o.groupCard},a?p().createElement("div",{className:o.groupHeaderMobile,onClick:()=>m(e.operatorName),role:"button",tabIndex:0},p().createElement("div",{className:o.mobileHeaderRowTop},p().createElement("div",{className:o.mobileHeaderTitleGroup},p().createElement(u.Icon,{name:i?"angle-down":"angle-right",size:"md",className:o.chevronIcon}),p().createElement("span",{className:o.operatorTitleMobile},e.operatorName)),p().createElement("div",{className:o.statusSummaryMobile},p().createElement("span",{className:o.onlineBadge,title:"Online Stationen"},"🟢 ",e.onlineCount),p().createElement("span",{className:e.offlineCount>0?o.offlineBadge:o.offlineZeroBadge,title:"Offline Stationen"},"🔴 ",e.offlineCount))),p().createElement("div",{className:o.mobileHeaderRowBottom},p().createElement("div",{className:o.mobileBadgesGroup},p().createElement("span",{className:o.wellCountBadge},e.wells.length," ",1===e.wells.length?"Station":"Stationen"),e.betreiberkennzahl&&p().createElement("span",{className:o.bzkBadge},"ID: ",e.betreiberkennzahl)),p().createElement("div",{className:o.mobileMetricsGroup},p().createElement("span",{className:o.summaryMetricMobile},"12h: ",p().createElement("strong",null,b(e.totalConsumption12h,c,d,t.consumption12hUnit||"m³"))),p().createElement("span",{className:o.mobileBullet},"•"),p().createElement("span",{className:o.summaryMetricMobile},"Jahr: ",p().createElement("strong",null,b(e.totalConsumptionYear,c,d,t.consumptionYearUnit||"m³")))))):p().createElement("div",{className:o.groupHeader,onClick:()=>m(e.operatorName),role:"button",tabIndex:0},p().createElement("div",{className:o.groupHeaderLeft},p().createElement(u.Icon,{name:i?"angle-down":"angle-right",size:"md",className:o.chevronIcon}),p().createElement("span",{className:o.operatorTitle},e.operatorName),p().createElement("span",{className:o.wellCountBadge},e.wells.length," ",1===e.wells.length?"Station":"Stationen"),e.betreiberkennzahl&&p().createElement("span",{className:o.bzkBadge},"ID: ",e.betreiberkennzahl)),p().createElement("div",{className:o.groupHeaderRight},p().createElement("span",{className:o.summaryMetric},"12h: ",p().createElement("strong",null,b(e.totalConsumption12h,c,d,t.consumption12hUnit||"m³"))),p().createElement("span",{className:o.summaryMetric},"Jahr: ",p().createElement("strong",null,b(e.totalConsumptionYear,c,d,t.consumptionYearUnit||"m³"))),p().createElement("div",{className:o.statusSummary},p().createElement("span",{className:o.onlineBadge,title:"Online Stationen"},"🟢 ",e.onlineCount),p().createElement("span",{className:e.offlineCount>0?o.offlineBadge:o.offlineZeroBadge,title:"Offline Stationen"},"🔴 ",e.offlineCount)))),i&&p().createElement("div",{className:o.groupContent},p().createElement(S,{wells:e.wells,options:t,showOperatorColumn:!1,isNarrow:a})))})))},M=e=>({container:m.css`
    display: flex;
    flex-direction: column;
    gap: ${e.spacing(1.5)};
  `,actionBar:m.css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: ${e.spacing(1)};
  `,actionBarNarrow:m.css`
    display: flex;
    flex-direction: column;
    gap: ${e.spacing(1)};
    width: 100%;
  `,searchWrapper:m.css`
    flex: 1;
    min-width: 240px;
    max-width: 420px;
  `,searchWrapperNarrow:m.css`
    width: 100%;
  `,buttonGroup:m.css`
    display: flex;
    gap: ${e.spacing(1)};
  `,buttonGroupNarrow:m.css`
    display: flex;
    gap: ${e.spacing(1)};
    width: 100%;
  `,fullFlexButton:m.css`
    flex: 1;
  `,groupList:m.css`
    display: flex;
    flex-direction: column;
    gap: ${e.spacing(1.25)};
  `,groupCard:m.css`
    border: 1px solid ${e.colors.border.weak};
    border-radius: ${e.shape.radius.default};
    background: ${e.colors.background.secondary};
    overflow-x: auto;
    scrollbar-gutter: stable;
    scrollbar-width: thin;
    scrollbar-color: ${e.colors.border.strong} ${e.colors.background.secondary};
    &::-webkit-scrollbar {
      height: 8px;
    }
    &::-webkit-scrollbar-track {
      background: ${e.colors.background.secondary};
      border-radius: 4px;
    }
    &::-webkit-scrollbar-thumb {
      background: ${e.colors.border.strong};
      border-radius: 4px;
    }
    &::-webkit-scrollbar-thumb:hover {
      background: ${e.colors.text.secondary};
    }
  `,groupCardMobile:m.css`
    border: 1px solid ${e.colors.border.weak};
    border-radius: ${e.shape.radius.default};
    background: ${e.colors.background.secondary};
    overflow-x: hidden;
    width: 100%;
    box-sizing: border-box;
  `,groupHeader:m.css`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: ${e.spacing(2)};
    padding: ${e.spacing(1.2)} ${e.spacing(1.5)};
    background: ${e.colors.background.secondary};
    cursor: pointer;
    user-select: none;
    transition: background 0.15s ease-in-out;
    white-space: nowrap;
    min-width: max-content;
    &:hover {
      background: ${e.colors.action.hover};
    }
  `,groupHeaderMobile:m.css`
    display: flex;
    flex-direction: column;
    gap: ${e.spacing(.75)};
    padding: ${e.spacing(1)} ${e.spacing(1.25)};
    background: ${e.colors.background.secondary};
    cursor: pointer;
    user-select: none;
    transition: background 0.15s ease-in-out;
    width: 100%;
    box-sizing: border-box;
    overflow: hidden;
    &:hover {
      background: ${e.colors.action.hover};
    }
  `,mobileHeaderRowTop:m.css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    gap: ${e.spacing(1)};
    box-sizing: border-box;
  `,mobileHeaderTitleGroup:m.css`
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    flex: 1;
    overflow: hidden;
  `,operatorTitleMobile:m.css`
    font-size: 15px;
    font-weight: ${e.typography.fontWeightBold};
    color: ${e.colors.text.primary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,statusSummaryMobile:m.css`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    flex-shrink: 0;
    white-space: nowrap;
  `,mobileHeaderRowBottom:m.css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    row-gap: 4px;
    column-gap: 8px;
    font-size: 11px;
    color: ${e.colors.text.secondary};
    width: 100%;
    box-sizing: border-box;
  `,mobileBadgesGroup:m.css`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  `,mobileMetricsGroup:m.css`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: nowrap;
    white-space: nowrap;
  `,summaryMetricMobile:m.css`
    font-size: 11px;
    color: ${e.colors.text.secondary};
    white-space: nowrap;
    strong {
      color: ${e.colors.text.primary};
      font-family: ${e.typography.fontFamilyMonospace};
      font-weight: ${e.typography.fontWeightMedium};
    }
  `,mobileMetricDivider:m.css`
    color: ${e.colors.border.medium};
    margin: 0 2px;
    font-size: 10px;
  `,mobileBullet:m.css`
    color: ${e.colors.text.disabled};
    font-size: 9px;
  `,groupHeaderLeft:m.css`
    display: flex;
    align-items: center;
    gap: ${e.spacing(1)};
    flex-wrap: nowrap;
    min-width: 0;
    flex: 1;
    white-space: nowrap;
  `,chevronIcon:m.css`
    color: ${e.colors.text.secondary};
    flex-shrink: 0;
  `,operatorTitle:m.css`
    font-size: clamp(16px, 1.1vw, 20px);
    font-weight: ${e.typography.fontWeightBold};
    color: ${e.colors.text.primary};
    white-space: nowrap;
  `,wellCountBadge:m.css`
    font-size: clamp(11px, 0.75vw, 13px);
    background: ${e.colors.background.canvas};
    border: 1px solid ${e.colors.border.weak};
    padding: 2px 7px;
    border-radius: ${e.shape.radius.pill};
    color: ${e.colors.text.secondary};
    white-space: nowrap;
  `,bzkBadge:m.css`
    font-size: clamp(11px, 0.75vw, 13px);
    font-family: ${e.typography.fontFamilyMonospace};
    background: ${e.colors.background.canvas};
    border: 1px solid ${e.colors.border.weak};
    padding: 2px 5px;
    border-radius: 4px;
    color: ${e.colors.text.secondary};
    white-space: nowrap;
  `,groupHeaderRight:m.css`
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: ${e.spacing(2.5)};
    flex-wrap: nowrap !important;
    flex-shrink: 0;
    white-space: nowrap;
  `,summaryMetric:m.css`
    font-size: clamp(13px, 0.9vw, 16px);
    color: ${e.colors.text.secondary};
    white-space: nowrap;
    strong {
      color: ${e.colors.text.primary};
      font-family: ${e.typography.fontFamilyMonospace};
      font-size: clamp(13px, 0.9vw, 16px);
    }
  `,statusSummary:m.css`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: ${e.typography.bodySmall.fontSize};
    white-space: nowrap;
  `,onlineBadge:m.css`
    color: ${e.colors.success.text};
    font-weight: ${e.typography.fontWeightMedium};
    white-space: nowrap;
    display: inline-flex;
    align-items: center;
    gap: 4px;
  `,offlineBadge:m.css`
    color: ${e.colors.error.text};
    font-weight: ${e.typography.fontWeightMedium};
    white-space: nowrap;
    display: inline-flex;
    align-items: center;
    gap: 4px;
  `,offlineZeroBadge:m.css`
    color: ${e.colors.text.secondary};
    opacity: 0.6;
    font-weight: ${e.typography.fontWeightRegular};
    white-space: nowrap;
    display: inline-flex;
    align-items: center;
    gap: 4px;
  `,groupContent:m.css`
    padding: ${e.spacing(1.25)};
    background: ${e.colors.background.primary};
    border-top: 1px solid ${e.colors.border.weak};
  `,emptySearch:m.css`
    padding: ${e.spacing(3)};
    text-align: center;
    color: ${e.colors.text.secondary};
    background: ${e.colors.background.secondary};
    border-radius: ${e.shape.radius.default};
  `}),F=({options:e,isAuthority:t,isNarrow:a=!1})=>{const r=(0,u.useStyles2)(I),o=e.quickLinks,n=t&&o.showGroundwaterLink,i=o.showWeatherLink;return n||i?p().createElement("div",{className:r.container},p().createElement("h3",{className:r.sectionHeading},"Weitere Messstellen & Messwerte"),p().createElement("div",{className:a?r.cardsGridNarrow:r.cardsGrid},n&&p().createElement("div",{className:r.card},p().createElement("div",{className:r.cardHeader},p().createElement("div",{className:r.cardTextWrapper},p().createElement("h4",{className:r.cardTitle},o.groundwaterTitle||"Zentrale Netz- & Pegelüberwachung"))),p().createElement("div",{className:r.linkList},p().createElement("a",{href:o.groundwaterUrl||"/d/grid-telemetry",className:r.primaryLink},p().createElement(u.Icon,{name:"arrow-right",size:"sm"}),p().createElement("span",null,o.groundwaterLinkLabel||"Zu den Netzmesswerten")))),i&&p().createElement("div",{className:r.card},p().createElement("div",{className:r.cardHeader},p().createElement("div",{className:r.cardTextWrapper},p().createElement("h4",{className:r.cardTitle},o.weatherTitle||"Meteorologische Referenzstation"))),p().createElement("div",{className:r.linkList},t&&o.weatherInternalUrl&&p().createElement("a",{href:o.weatherInternalUrl,className:r.primaryLink},p().createElement(u.Icon,{name:"database",size:"sm"}),p().createElement("span",null,o.weatherInternalLinkLabel||"Zu den meteorologischen Stationsdaten")),o.weatherExternalUrl&&p().createElement("a",{href:o.weatherExternalUrl,target:"_blank",rel:"noopener noreferrer",className:r.externalLink},p().createElement(u.Icon,{name:"external-link-alt",size:"sm"}),p().createElement("span",null,o.weatherExternalLinkLabel||"Nationaler Wetterdienst (DWD)")))))):null},I=e=>({container:m.css`
    display: flex;
    flex-direction: column;
    gap: ${e.spacing(1.5)};
    margin-top: ${e.spacing(1)};
    padding-top: ${e.spacing(1.5)};
    border-top: 1px solid ${e.colors.border.weak};
  `,sectionHeading:m.css`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;
    font-size: 15px;
    font-weight: ${e.typography.fontWeightBold};
    color: ${e.colors.text.primary};
  `,cardsGrid:m.css`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: ${e.spacing(1.5)};
  `,cardsGridNarrow:m.css`
    display: flex;
    flex-direction: column;
    gap: ${e.spacing(1.5)};
    width: 100%;
  `,card:m.css`
    background: ${e.colors.background.secondary};
    border: 1px solid ${e.colors.border.weak};
    border-radius: ${e.shape.radius.default};
    padding: ${e.spacing(1.5)};
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: ${e.spacing(1.25)};
    box-shadow: ${e.shadows.z1};
  `,cardHeader:m.css`
    display: flex;
    align-items: flex-start;
    gap: ${e.spacing(1.25)};
  `,cardTextWrapper:m.css`
    min-width: 0;
    flex: 1;
  `,cardIconWater:m.css`
    width: 36px;
    height: 36px;
    border-radius: 6px;
    background: ${e.colors.primary.transparent};
    color: ${e.colors.primary.text};
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  `,cardIconWeather:m.css`
    width: 36px;
    height: 36px;
    border-radius: 6px;
    background: ${e.colors.warning.transparent};
    color: ${e.colors.warning.text};
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  `,cardTitle:m.css`
    margin: 0 0 3px 0;
    font-size: 15px;
    font-weight: ${e.typography.fontWeightBold};
    color: ${e.colors.text.primary};
    line-height: 1.3;
  `,cardDescription:m.css`
    margin: 0;
    font-size: ${e.typography.bodySmall.fontSize};
    color: ${e.colors.text.secondary};
    line-height: 1.3;
  `,linkList:m.css`
    display: flex;
    flex-direction: column;
    gap: ${e.spacing(.75)};
    padding-top: ${e.spacing(1)};
    border-top: 1px solid ${e.colors.border.weak};
  `,primaryLink:m.css`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: ${e.typography.body.fontSize};
    font-weight: ${e.typography.fontWeightMedium};
    color: ${e.colors.primary.text};
    text-decoration: none;
    line-height: 1.3;
    &:hover {
      text-decoration: underline;
    }
  `,externalLink:m.css`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: ${e.typography.body.fontSize};
    color: ${e.colors.text.secondary};
    text-decoration: none;
    line-height: 1.3;
    &:hover {
      color: ${e.colors.primary.text};
      text-decoration: underline;
    }
  `}),B=({options:e,isAuthority:t,isNarrow:a=!1})=>{var r,o;const n=(0,u.useStyles2)(U),i=e.demoDashboard;if(!function(e,t){if(!e||!e.showDemoDashboard)return!1;const a=e.visibility||"authority";return"all"===a||("authority"===a?t:"operator"===a&&!t)}(i,t))return null;const l=function(e,t,a){const r=(a?a(e||""):e||"").trim();if(!r)return"";if(/^https?:\/\//i.test(r))return r;let o;if(r.startsWith("/"))o=r;else if(r.startsWith("d/"))o=`/${r}`;else{const e=r.indexOf("?");if(-1!==e){const t=r.slice(0,e),a=r.slice(e+1);o=`/d/${encodeURIComponent(t)}?${a}`}else{var n,i;const e=encodeURIComponent((null===(n=t.wellLinks)||void 0===n?void 0:n.defaultTimeFrom)||"now-5d"),a=encodeURIComponent((null===(i=t.wellLinks)||void 0===i?void 0:i.defaultTimeTo)||"now");o=`/d/${encodeURIComponent(r)}?from=${e}&to=${a}`}}const l=w();return l&&o.startsWith("/")&&!o.startsWith(l)&&(o=`${l}${o}`),o}((null==i?void 0:i.url)||"",e);if(!l)return null;const s=(null==i||null===(r=i.title)||void 0===r?void 0:r.trim())||"Demo-Dashboard",d=(null==i||null===(o=i.linkLabel)||void 0===o?void 0:o.trim())||"",c=Boolean(null==i?void 0:i.openInNewTab),m=c?"external-link-alt":"arrow-right";return a?p().createElement("a",{href:l,target:c?"_blank":"_self",rel:c?"noopener noreferrer":void 0,className:n.cardMobile,title:s},p().createElement("div",{className:n.mobileTopRow},p().createElement("div",{className:n.mobileTitleGroup},p().createElement(u.Icon,{name:"dashboard",size:"md",className:n.titleIcon}),p().createElement("span",{className:n.titleMobile},s)),p().createElement("span",{className:n.demoBadge},"Demo")),p().createElement("div",{className:n.mobileBottomRow},p().createElement("span",{className:n.actionText},d||"Öffnen"),p().createElement(u.Icon,{name:m,size:"sm"}))):p().createElement("a",{href:l,target:c?"_blank":"_self",rel:c?"noopener noreferrer":void 0,className:n.card,title:s},p().createElement("div",{className:n.leftGroup},p().createElement(u.Icon,{name:"dashboard",size:"md",className:n.titleIcon}),p().createElement("span",{className:n.title},s),p().createElement("span",{className:n.demoBadge},"Demo")),p().createElement("div",{className:n.rightGroup},d&&p().createElement("span",{className:n.actionText},d),p().createElement(u.Icon,{name:m,size:"sm"})))},U=e=>({card:m.css`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: ${e.spacing(2)};
    padding: ${e.spacing(1.2)} ${e.spacing(1.5)};
    background: ${e.colors.background.secondary};
    border: 1px solid ${e.colors.border.weak};
    border-left: 3px solid ${e.colors.primary.border};
    border-radius: ${e.shape.radius.default};
    text-decoration: none;
    color: ${e.colors.text.primary};
    cursor: pointer;
    transition: background 0.15s ease-in-out, border-color 0.15s ease-in-out;
    &:hover {
      background: ${e.colors.action.hover};
      border-color: ${e.colors.border.medium};
      border-left-color: ${e.colors.primary.main};
      text-decoration: none;
    }
  `,cardMobile:m.css`
    display: flex;
    flex-direction: column;
    gap: ${e.spacing(.75)};
    padding: ${e.spacing(1)} ${e.spacing(1.25)};
    width: 100%;
    box-sizing: border-box;
    overflow: hidden;
    background: ${e.colors.background.secondary};
    border: 1px solid ${e.colors.border.weak};
    border-left: 3px solid ${e.colors.primary.border};
    border-radius: ${e.shape.radius.default};
    text-decoration: none;
    color: ${e.colors.text.primary};
    cursor: pointer;
    transition: background 0.15s ease-in-out, border-color 0.15s ease-in-out;
    &:hover {
      background: ${e.colors.action.hover};
      border-color: ${e.colors.border.medium};
      border-left-color: ${e.colors.primary.main};
      text-decoration: none;
    }
  `,leftGroup:m.css`
    display: flex;
    align-items: center;
    gap: ${e.spacing(1)};
    min-width: 0;
    flex: 1;
  `,rightGroup:m.css`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: ${e.colors.primary.text};
    font-size: ${e.typography.body.fontSize};
    font-weight: ${e.typography.fontWeightMedium};
    flex-shrink: 0;
    white-space: nowrap;
  `,titleIcon:m.css`
    color: ${e.colors.primary.text};
    flex-shrink: 0;
  `,title:m.css`
    font-size: clamp(15px, 1.05vw, 18px);
    font-weight: ${e.typography.fontWeightBold};
    color: ${e.colors.text.primary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,demoBadge:m.css`
    font-size: clamp(11px, 0.75vw, 13px);
    background: ${e.colors.background.canvas};
    border: 1px solid ${e.colors.border.weak};
    padding: 2px 7px;
    border-radius: ${e.shape.radius.pill};
    color: ${e.colors.text.secondary};
    white-space: nowrap;
    flex-shrink: 0;
  `,mobileTopRow:m.css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${e.spacing(1)};
    width: 100%;
    box-sizing: border-box;
  `,mobileTitleGroup:m.css`
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    flex: 1;
    overflow: hidden;
  `,titleMobile:m.css`
    font-size: 15px;
    font-weight: ${e.typography.fontWeightBold};
    color: ${e.colors.text.primary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,mobileBottomRow:m.css`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 6px;
    color: ${e.colors.primary.text};
    font-size: ${e.typography.bodySmall.fontSize};
    font-weight: ${e.typography.fontWeightMedium};
    width: 100%;
    box-sizing: border-box;
  `,actionText:m.css`
    line-height: 1.3;
  `});function W(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}function R(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{},r=Object.keys(a);"function"==typeof Object.getOwnPropertySymbols&&(r=r.concat(Object.getOwnPropertySymbols(a).filter(function(e){return Object.getOwnPropertyDescriptor(a,e).enumerable}))),r.forEach(function(t){W(e,t,a[t])})}return e}function j(e,t){return t=null!=t?t:{},Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):function(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),a.push.apply(a,r)}return a}(Object(t)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(t,a))}),e}const A=e=>({container:m.css`
    padding: ${e.spacing(2)};
    box-sizing: border-box;
    overflow-y: auto;
    overflow-x: auto;
    scrollbar-gutter: stable;
    scrollbar-width: thin;
    scrollbar-color: ${e.isDark?"rgba(255, 255, 255, 0.35)":"rgba(0, 0, 0, 0.35)"} ${e.isDark?"rgba(0, 0, 0, 0.25)":"rgba(0, 0, 0, 0.05)"};
    &::-webkit-scrollbar {
      width: 10px;
      height: 8px;
    }
    &::-webkit-scrollbar-track {
      background: ${e.isDark?"rgba(0, 0, 0, 0.25)":"rgba(0, 0, 0, 0.05)"};
      border-radius: 5px;
    }
    &::-webkit-scrollbar-thumb {
      background: ${e.isDark?"rgba(255, 255, 255, 0.35)":"rgba(0, 0, 0, 0.35)"};
      border-radius: 5px;
      border: 2px solid transparent;
      background-clip: padding-box;
    }
    &::-webkit-scrollbar-thumb:hover {
      background: ${e.isDark?"rgba(255, 255, 255, 0.6)":"rgba(0, 0, 0, 0.6)"};
    }
    display: flex;
    flex-direction: column;
    gap: ${e.spacing(1.5)};
    font-family: ${e.typography.fontFamily};
    color: ${e.colors.text.primary};
  `,containerNarrow:m.css`
    padding: ${e.spacing(1)};
    box-sizing: border-box;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-gutter: stable;
    scrollbar-width: thin;
    scrollbar-color: ${e.isDark?"rgba(255, 255, 255, 0.35)":"rgba(0, 0, 0, 0.35)"} ${e.isDark?"rgba(0, 0, 0, 0.25)":"rgba(0, 0, 0, 0.05)"};
    &::-webkit-scrollbar {
      width: 8px;
      height: 0px;
    }
    &::-webkit-scrollbar-track {
      background: ${e.isDark?"rgba(0, 0, 0, 0.25)":"rgba(0, 0, 0, 0.05)"};
      border-radius: 4px;
    }
    &::-webkit-scrollbar-thumb {
      background: ${e.isDark?"rgba(255, 255, 255, 0.35)":"rgba(0, 0, 0, 0.35)"};
      border-radius: 4px;
      border: 1px solid transparent;
      background-clip: padding-box;
    }
    &::-webkit-scrollbar-thumb:hover {
      background: ${e.isDark?"rgba(255, 255, 255, 0.6)":"rgba(0, 0, 0, 0.6)"};
    }
    display: flex;
    flex-direction: column;
    gap: ${e.spacing(1)};
    font-family: ${e.typography.fontFamily};
    color: ${e.colors.text.primary};
  `,sampleDataBanner:m.css`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: ${e.spacing(.75)} ${e.spacing(1.5)};
    background: ${e.colors.info.transparent};
    border: 1px solid ${e.colors.info.border};
    border-radius: ${e.shape.radius.default};
    color: ${e.colors.info.text};
    font-size: ${e.typography.bodySmall.fontSize};
    font-weight: ${e.typography.fontWeightMedium};
  `,operatorWellSection:m.css`
    display: flex;
    flex-direction: column;
    gap: ${e.spacing(1)};
  `,sectionHeader:m.css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: ${e.spacing(.5)};
  `,sectionTitle:m.css`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;
    font-size: 15px;
    font-weight: ${e.typography.fontWeightBold};
    color: ${e.colors.text.primary};
  `,noDataCard:m.css`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: ${e.spacing(4)};
    background: ${e.colors.background.secondary};
    border: 1px dashed ${e.colors.border.medium};
    border-radius: ${e.shape.radius.default};
    text-align: center;
    gap: ${e.spacing(1)};
  `,noDataIcon:m.css`
    color: ${e.colors.text.secondary};
  `,noDataTitle:m.css`
    font-size: ${e.typography.h5.fontSize};
    font-weight: ${e.typography.fontWeightBold};
    color: ${e.colors.text.primary};
  `,noDataDescription:m.css`
    font-size: ${e.typography.body.fontSize};
    color: ${e.colors.text.secondary};
    max-width: 520px;
    line-height: 1.4;
  `}),V=({value:e,onChange:t,context:a})=>{const r=(a.data||[]).flatMap(e=>e.fields.map(e=>e.name));let o=[];try{const e=(0,N.getTemplateSrv)().getVariables();e&&Array.isArray(e)&&(o=e.map(e=>`\${${e.name}}`))}catch(e){}const n=["${__user.name}","${__user.login}","${__user.email}","${__user.id}","${__dashboard.name}","${__dashboard.uid}"],i=[...Array.from(new Set(r.filter(Boolean))).map(e=>({label:`Column: ${e}`,value:e})),...Array.from(new Set([...o,...n])).map(e=>({label:`Variable: ${e}`,value:e})),...!e||r.includes(e)||o.includes(e)||n.includes(e)?[]:[{label:`Value / Variable: ${e}`,value:e}]];return p().createElement(u.Combobox,{isClearable:!0,createCustomValue:!0,customValueDescription:"Use as variable or custom value",options:i,value:e,onChange:e=>{var a;return t(null!==(a=null==e?void 0:e.value)&&void 0!==a?a:"")}})},P=new d.PanelPlugin(({options:e,data:t,width:a,height:r,replaceVariables:o})=>{var n,i;const l=(0,u.useStyles2)(A),s=a<720,d=(0,c.useMemo)(()=>o?j(R({},e),{header:j(R({},e.header),{headerTitle:o(e.header.headerTitle||""),userName:o(e.header.userName||""),authorityName:o(e.header.authorityName||""),betreiberkennzahl:o(e.header.betreiberkennzahl||"")}),quickLinks:j(R({},e.quickLinks),{groundwaterTitle:o(e.quickLinks.groundwaterTitle||""),groundwaterLinkLabel:o(e.quickLinks.groundwaterLinkLabel||""),groundwaterUrl:o(e.quickLinks.groundwaterUrl||""),weatherTitle:o(e.quickLinks.weatherTitle||""),weatherInternalLinkLabel:o(e.quickLinks.weatherInternalLinkLabel||""),weatherInternalUrl:o(e.quickLinks.weatherInternalUrl||""),weatherExternalLinkLabel:o(e.quickLinks.weatherExternalLinkLabel||""),weatherExternalUrl:o(e.quickLinks.weatherExternalUrl||"")}),wellLinks:j(R({},e.wellLinks),{wellUrlPattern:o(e.wellLinks.wellUrlPattern||""),targetDashboardUid:o(e.wellLinks.targetDashboardUid||"")}),demoDashboard:e.demoDashboard?j(R({},e.demoDashboard),{title:o(e.demoDashboard.title||""),linkLabel:o(e.demoDashboard.linkLabel||""),url:o(e.demoDashboard.url||"")}):void 0}):e,[e,o]),{extractedRows:m,detectedRole:g,detectedAuthority:h,detectedBetreiberkennzahl:b,detectedUserName:f}=(0,c.useMemo)(()=>{const e=y(t.series||[],d,o);return{extractedRows:e.rows,detectedRole:e.detectedRole,detectedAuthority:e.detectedAuthority,detectedBetreiberkennzahl:e.detectedBetreiberkennzahl,detectedUserName:e.detectedUserName}},[t.series,d,o]),w=null===(n=d.showSampleDataOnEmpty)||void 0===n||n,x=0===m.length&&w,N=(0,c.useMemo)(()=>k(x?v:m),[x,m]),D=(0,c.useMemo)(()=>$(N,e.excludedOperators),[N,e.excludedOperators]),z=(0,c.useMemo)(()=>"authority"===d.viewMode||"operator"!==d.viewMode&&("authority"===g||"admin"===g||"operator"!==g&&D.length>1),[d.viewMode,g,D.length]);return p().createElement("div",{className:s?l.containerNarrow:l.container,style:{width:"100%",maxWidth:`${a}px`,height:`${r}px`,maxHeight:`${r}px`,overflowY:"auto",overflowX:s?"hidden":"auto",boxSizing:"border-box"}},x&&p().createElement("div",{className:l.sampleDataBanner},p().createElement(u.Icon,{name:"info-circle",size:"sm"}),p().createElement("span",null,"Vorschau-Modus mit Demodaten für Versorgungsnetze. Sobald eine Datenabfrage konfiguriert ist, wird diese Ansicht automatisch ersetzt.")),p().createElement(E,{options:d,isAuthority:z,detectedRole:g,detectedAuthority:h,detectedBetreiberkennzahl:b||(null===(i=N.find(e=>Boolean(e.betreiberkennzahl)))||void 0===i?void 0:i.betreiberkennzahl),detectedUserName:f,operatorName:N.length>0?N[0].operator:void 0,isNarrow:s}),0===N.length?p().createElement("div",{className:l.noDataCard},p().createElement("div",{className:l.noDataIcon},p().createElement(u.Icon,{name:"info-circle",size:"xl"})),p().createElement("div",{className:l.noDataTitle},"Keine Telemetriedaten verfügbar"),p().createElement("div",{className:l.noDataDescription},'Fügen Sie eine Datenquellenabfrage hinzu und ordnen Sie die Spalten in den Panel-Einstellungen unter "Spaltenzuordnung (Queries)" zu.')):z?p().createElement(T,{groups:D,options:d,isNarrow:s}):p().createElement("div",{className:l.operatorWellSection},p().createElement("div",{className:l.sectionHeader},p().createElement("h3",{className:l.sectionTitle},p().createElement(u.Icon,{name:"database",size:"md"}),"Anlagenübersicht (",N.length," ",1===N.length?"Station":"Stationen",")")),p().createElement(S,{wells:N,options:d,showOperatorColumn:!1,isNarrow:s})),p().createElement(B,{options:d,isAuthority:z,isNarrow:s}),p().createElement(F,{options:d,isAuthority:z,isNarrow:s}))}).setPanelOptions(e=>{e.addRadio({path:"viewMode",name:"View Mode",category:["View Mode & Roles"],description:"Automatic role detection or force a specific view mode.",defaultValue:"auto",settings:{options:[{label:"Auto (Automatic Detection)",value:"auto"},{label:"Authority View (Grouped by Operator)",value:"authority"},{label:"Operator View (Own Assets)",value:"operator"}]}}).addCustomEditor({id:"fieldMappings.wellNameField",path:"fieldMappings.wellNameField",name:"Station / Asset Name Column",category:["Column Mapping (Queries)"],description:'Column with the name or title of the station/asset (e.g. "title", "brunnenbezeichnung")',editor:V,defaultValue:""}).addCustomEditor({id:"fieldMappings.wellIdField",path:"fieldMappings.wellIdField",name:"Asset ID / Code Column",category:["Column Mapping (Queries)"],description:'Column containing the asset ID (e.g. "well_id", "objektkennzahl")',editor:V,defaultValue:""}).addCustomEditor({id:"fieldMappings.operatorField",path:"fieldMappings.operatorField",name:"Operator (Company / Organization)",category:["Column Mapping (Queries)"],description:'Column containing the operator name (e.g. "Betreiber")',editor:V,defaultValue:"Betreiber"}).addCustomEditor({id:"fieldMappings.meterReadingField",path:"fieldMappings.meterReadingField",name:"Current Meter Reading Column",category:["Column Mapping (Queries)"],description:"Column containing the latest meter reading value",editor:V,defaultValue:""}).addCustomEditor({id:"fieldMappings.consumption12hField",path:"fieldMappings.consumption12hField",name:"12h Consumption Column",category:["Column Mapping (Queries)"],description:"Column containing the consumption over the last 12 hours",editor:V,defaultValue:""}).addCustomEditor({id:"fieldMappings.consumptionYearField",path:"fieldMappings.consumptionYearField",name:"Annual Consumption Column",category:["Column Mapping (Queries)"],description:"Column containing cumulative calendar year consumption",editor:V,defaultValue:""}).addCustomEditor({id:"fieldMappings.lastSeenField",path:"fieldMappings.lastSeenField",name:"Telemetry Timestamp Column",category:["Column Mapping (Queries)"],description:"Timestamp of the last telemetry message for 24h freshness check",editor:V,defaultValue:""}).addCustomEditor({id:"fieldMappings.statusField",path:"fieldMappings.statusField",name:"Status Column (Optional Override)",category:["Column Mapping (Queries)"],description:"Optional: If status is already provided as 1/0, boolean, or online/offline",editor:V,defaultValue:""}).addCustomEditor({id:"fieldMappings.dashboardUidField",path:"fieldMappings.dashboardUidField",name:"Dashboard UID Column (Optional)",category:["Column Mapping (Queries)"],description:"Optional: Column containing individual Grafana dashboard UID per station",editor:V,defaultValue:""}).addCustomEditor({id:"fieldMappings.betreiberkennzahlField",path:"fieldMappings.betreiberkennzahlField",name:"Operator ID / Kennzahl Column (Optional)",category:["Column Mapping (Queries)"],description:'Optional: Column with operator numerical ID from the database (e.g. "betreiberkennzahl")',editor:V,defaultValue:""}).addCustomEditor({id:"fieldMappings.authorityNameField",path:"fieldMappings.authorityNameField",name:"Authority / Agency Column (Optional)",category:["Column Mapping (Queries)"],description:"Optional: Column with name of the supervisory authority or agency",editor:V,defaultValue:""}).addCustomEditor({id:"fieldMappings.userNameField",path:"fieldMappings.userNameField",name:"User Name Column (Optional)",category:["Column Mapping (Queries)"],description:'Optional: Column with user display name from query (e.g. "user_name")',editor:V,defaultValue:""}).addBooleanSwitch({path:"header.showHeader",name:"Show Header Banner",category:["Header & Greeting"],defaultValue:!0}).addTextInput({path:"header.headerTitle",name:"Project Title",category:["Header & Greeting"],description:'Top header title banner (e.g. "Pilotprojekt Funkzähler Bergtheimer Mulde")',defaultValue:"Smart Utility & Grid Operations"}).addTextInput({path:"header.userName",name:"User Name (Template / Fallback)",category:["Header & Greeting"],description:"Supports Grafana variables like ${__user.name} or ${__user.login}",defaultValue:"${__user.name}"}).addTextInput({path:"header.authorityName",name:"Authority / Agency Name (Fallback)",category:["Header & Greeting"],defaultValue:""}).addTextInput({path:"header.betreiberkennzahl",name:"Operator ID / Kennzahl (Fallback)",category:["Header & Greeting"],defaultValue:""}).addSelect({path:"numberFormat",name:"Number Format",category:["Formatting & Status"],defaultValue:"de-grouped",settings:{options:[{label:"German with Separators (22.123 m³ / 21,5 m³)",value:"de-grouped"},{label:"German without Separator (22123 m³ / 21,5 m³)",value:"de-plain"},{label:"English with Separators (22,123 m³ / 21.5 m³)",value:"en-grouped"},{label:"Standard (22123 m³ / 21.5 m³)",value:"en-plain"}]}}).addNumberInput({path:"readingDecimals",name:"Meter Reading Decimals",category:["Formatting & Status"],defaultValue:0}).addNumberInput({path:"consumptionDecimals",name:"Consumption Decimals",category:["Formatting & Status"],defaultValue:0}).addTextInput({path:"meterReadingUnit",name:"Meter Reading Unit",category:["Formatting & Status"],defaultValue:"m³"}).addTextInput({path:"consumption12hUnit",name:"12h Consumption Unit",category:["Formatting & Status"],defaultValue:"m³"}).addTextInput({path:"consumptionYearUnit",name:"Annual Consumption Unit",category:["Formatting & Status"],defaultValue:"m³"}).addNumberInput({path:"freshnessHoursThreshold",name:"Freshness Threshold in Hours (Green / Red Dot)",category:["Formatting & Status"],description:"Within this threshold = Green dot, older = Red dot",defaultValue:24}).addTextInput({path:"excludedOperators",name:"Excluded Operators",category:["Formatting & Status"],description:'Comma-separated list of operator names to hide from the panel (e.g. "Hauptbetreiber")',defaultValue:"Hauptbetreiber"}).addBooleanSwitch({path:"searchEnabled",name:"Enable Search Bar (Authority View)",category:["Formatting & Status"],defaultValue:!0}).addBooleanSwitch({path:"defaultExpandedAccordions",name:"Expand Operator Accordions by Default",category:["Formatting & Status"],description:"If disabled, all operator accordions start collapsed.",defaultValue:!1}).addBooleanSwitch({path:"showSampleDataOnEmpty",name:"Show Sample Data when Queries are Empty",category:["Formatting & Status"],description:"Displays demo rows when no data source is connected yet.",defaultValue:!0}).addTextInput({path:"wellLinks.wellUrlPattern",name:"Asset Link URL Pattern",category:["Asset Navigation & Links"],description:"Placeholders: ${wellId}, ${id_raw}, ${dashboardUid}, ${from}, ${to}",defaultValue:"/d/${dashboardUid}?var-GroupWells=$__all&from=${from}&to=${to}"}).addTextInput({path:"wellLinks.targetDashboardUid",name:"Target Dashboard UID (Fallback)",category:["Asset Navigation & Links"],description:"Fallback dashboard UID if not returned in query columns",defaultValue:""}).addTextInput({path:"wellLinks.defaultTimeFrom",name:"Default Time Range From",category:["Asset Navigation & Links"],defaultValue:"now-5d"}).addTextInput({path:"wellLinks.defaultTimeTo",name:"Default Time Range To",category:["Asset Navigation & Links"],defaultValue:"now"}).addBooleanSwitch({path:"wellLinks.openInNewTab",name:"Open Link in New Tab",category:["Asset Navigation & Links"],defaultValue:!1}).addBooleanSwitch({path:"quickLinks.showGroundwaterLink",name:"Show Central Network Monitoring Link (Authority)",category:["Additional Stations & Weather"],defaultValue:!0}).addTextInput({path:"quickLinks.groundwaterTitle",name:"Network Monitoring Title",category:["Additional Stations & Weather"],defaultValue:"Zentrale Netz- & Pegelüberwachung"}).addTextInput({path:"quickLinks.groundwaterLinkLabel",name:"Network Monitoring Link Text",category:["Additional Stations & Weather"],defaultValue:"Zu den Netzmesswerten"}).addTextInput({path:"quickLinks.groundwaterUrl",name:"Network Monitoring URL",category:["Additional Stations & Weather"],defaultValue:"/d/grid-telemetry"}).addBooleanSwitch({path:"quickLinks.showWeatherLink",name:"Show Weather Station Link",category:["Additional Stations & Weather"],defaultValue:!0}).addTextInput({path:"quickLinks.weatherTitle",name:"Weather Station Title",category:["Additional Stations & Weather"],defaultValue:"Meteorologische Referenzstation"}).addTextInput({path:"quickLinks.weatherInternalLinkLabel",name:"Telemetry Data Link Text (Authority)",category:["Additional Stations & Weather"],defaultValue:"Zu den meteorologischen Stationsdaten"}).addTextInput({path:"quickLinks.weatherInternalUrl",name:"Telemetry Data URL",category:["Additional Stations & Weather"],defaultValue:"/d/weather-telemetry"}).addTextInput({path:"quickLinks.weatherExternalLinkLabel",name:"External Weather Service Link Text (All)",category:["Additional Stations & Weather"],defaultValue:"Nationaler Wetterdienst (DWD)"}).addTextInput({path:"quickLinks.weatherExternalUrl",name:"External Weather Service URL",category:["Additional Stations & Weather"],defaultValue:"https://www.dwd.de"}).addBooleanSwitch({path:"demoDashboard.showDemoDashboard",name:"Show Demo Dashboard",category:["Demo Dashboard"],description:"Display a link to the demo dashboard at the end of the well list.",defaultValue:!0}).addRadio({path:"demoDashboard.visibility",name:"Visible For",category:["Demo Dashboard"],description:"Choose which user views display the demo dashboard.",defaultValue:"authority",showIf:e=>{var t;return Boolean(null===(t=e.demoDashboard)||void 0===t?void 0:t.showDemoDashboard)},settings:{options:[{label:"Authority Only",value:"authority"},{label:"Operator Only",value:"operator"},{label:"All Views",value:"all"}]}}).addTextInput({path:"demoDashboard.title",name:"Demo Dashboard Title",category:["Demo Dashboard"],description:"Heading shown on the demo dashboard row.",defaultValue:"Demo-Dashboard",showIf:e=>{var t;return Boolean(null===(t=e.demoDashboard)||void 0===t?void 0:t.showDemoDashboard)}}).addTextInput({path:"demoDashboard.linkLabel",name:"Action Link Text",category:["Demo Dashboard"],description:"Clickable link text shown on the right (optional).",defaultValue:"Zum Demo-Dashboard",showIf:e=>{var t;return Boolean(null===(t=e.demoDashboard)||void 0===t?void 0:t.showDemoDashboard)}}).addTextInput({path:"demoDashboard.url",name:"Demo Dashboard URL or UID",category:["Demo Dashboard"],description:'Grafana dashboard UID (e.g. "demo-dashboard"), relative path (e.g. "/d/demo-dashboard"), or full URL. Sub-URLs like /grafana are prepended automatically.',defaultValue:"/d/demo-dashboard",showIf:e=>{var t;return Boolean(null===(t=e.demoDashboard)||void 0===t?void 0:t.showDemoDashboard)}}).addBooleanSwitch({path:"demoDashboard.openInNewTab",name:"Open in New Tab",category:["Demo Dashboard"],defaultValue:!1,showIf:e=>{var t;return Boolean(null===(t=e.demoDashboard)||void 0===t?void 0:t.showDemoDashboard)}})});return s})());
//# sourceMappingURL=module.js.map
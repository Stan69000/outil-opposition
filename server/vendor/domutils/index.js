// domutils 4 corrige GHSA-42h4-gpjh-8xhf et GHSA-67qx-9g9r-35qr, mais ne réexporte
// plus ces fonctions que css-select 5 (sous cheerio 1.2) attend encore.
// À supprimer, avec l'override de package.json, quand cheerio acceptera domutils 4.
export * from "domutils-4";
export { hasChildren, isCDATA, isComment, isDocument, isTag, isText } from "domhandler";

export const author = 'Dzaleka Online Services';

export function citations(id: string, title: string, url: string, published: Date) {
  const year = published.getUTCFullYear();
  const texTitle = title.replace(/[&%$#_{}]/g, '\\$&');
  const bibtex = `@incollection{dzaleka_${id.replace(/-/g, '_')},
  title = {{${texTitle}}},
  author = {{${author}}},
  booktitle = {Dzaleka Encyclopedia},
  year = {${year}},
  publisher = {${author}},
  url = {${url}}
}`;
  const ris = [
    'TY  - ENCYC', `TI  - ${title}`, 'T2  - Dzaleka Encyclopedia',
    `AU  - ${author},`, `PY  - ${year}`, `PB  - ${author}`, `UR  - ${url}`, 'ER  - ', '',
  ].join('\r\n');
  return {
    apa: `${author}. (${year}). ${title}. In Dzaleka Encyclopedia. ${url}`,
    mla: `“${title}.” Dzaleka Encyclopedia, ${author}, ${year}, ${url}.`,
    bibtex, ris,
  };
}

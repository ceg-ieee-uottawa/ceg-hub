// GitHub Pages serves this site from /cegsc-hub/, not from the domain root,
// so every path out of public/ has to carry that prefix. Vite puts it in
// BASE_URL. Content files keep writing plain paths like '/gallery/01.jpg'.
export const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

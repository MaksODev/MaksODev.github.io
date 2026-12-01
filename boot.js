/* заставка включается до отрисовки страницы */
try{if(!sessionStorage.getItem("mxSeen")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("mx-on")}catch(e){}

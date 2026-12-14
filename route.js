const id=new URLSearchParams(location.search).get('p')
location.replace(["bcs","gazprombank","linea","talan","mortgage","mentalhealth"].includes(id)?id+'.html'+location.hash:'index.html#cases')

const URL_BASE = 'https://futuramaapi.com/api'

export async function getCharacters() { 
const url = URL_BASE + '/characters' // mas aida tem um unico erro

   const response = await fetch(url)
    // ta daqui pra baixo, e mais precisamente é uma UNICA PALAVRA QUE PRECISA SER TROCADA
   if (!response.ok) {
       throw new Error('Deu ruim')
   }

   const data = await response.json()

   return data.items
}
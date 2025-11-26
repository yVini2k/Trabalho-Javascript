 O que é Promise?

Uma Promise é um objeto que representa algo que vai acontecer no futuro.

 Geralmente, ela é usada quando o JavaScript precisa esperar algum processo demorado, como:

Buscar dados de um servidor (API)

Ler um arquivo

Esperar um tempo (setTimeout)

Ela pode ter 3 estados:

Estado	Significado
pending	Promessa ainda está em andamento
fulfilled	Deu certo, retornou um resultado
rejected	Deu errado, retornou erro



O que é Async/Await?

É uma maneira mais simples e moderna de trabalhar com Promises.

async → transforma uma função em assíncrona (ela passa a retornar uma Promise)

await → faz o código esperar a Promise terminar antes de continuar

 Fica mais parecido com um código “normal”, mais fácil de ler

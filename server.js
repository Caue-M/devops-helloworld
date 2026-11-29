const http = require('node:http');

const porta = Number(process.env.PORT || 3000);

const servidor = http.createServer((requisicao, resposta) => {
  resposta.writeHead(200, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Commit-Sha': process.env.RENDER_GIT_COMMIT || 'local'
  });
  resposta.end('Hello World!');
});

servidor.listen(porta, '0.0.0.0', () => {
  console.log(`Aplicação disponível em http://localhost:${porta}`);
});

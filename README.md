# Architecture Experiments

Este projeto reúne experimentos sobre organização e integração de aplicações, com foco em manter uma arquitetura simples, navegável e fácil de adaptar.

A proposta não é apresentar uma arquitetura definitiva ou pronta para produção. O repositório funciona como um espaço para testar abordagens, avaliar responsabilidades entre camadas e registrar ideias que possam servir de base para outros projetos.

Os experimentos também ajudam a identificar soluções que possam ser extraídas e evoluir de forma independente, seja como biblioteca, serviço ou ferramenta reutilizável. Projetos como `query-fragments` e `easy-pdf-generator` nasceram dessa exploração.

Entre os conceitos explorados estão:

- separação entre rotas, controllers, services e repositories;
- validação de entrada e saída na fronteira HTTP;
- uso de schemas e DTOs para definir contratos;
- composição de consultas com o `query-fragments`;
- integração com o `easy-pdf-generator` para geração de PDFs;
- configuração e execução dos serviços com Docker Compose.

O serviço principal está em `services/core-api`. Algumas implementações ainda são experimentais e podem mudar conforme novas alternativas forem testadas.

## Execução

Crie o arquivo de configuração a partir do exemplo:

```bash
cp .env.example .env
```

Revise os valores do `.env` e inicie os serviços:

```bash
docker compose up
```

### Acesso à API

A API escuta na porta `3000` do container e é publicada na porta `3002` do Mac
(`DOCKER_CORE_API_PORTS="3002:3000"`), evitando a porta `3000` usada pelo Siclope.
As rotas têm o prefixo `/api/v1`. Por exemplo, para consultar os endereços de um
cliente no Postman, use `GET http://localhost:3002/api/v1/address/1?filters.lang=pt_BR`.

### Conexão com o MySQL

O `.env` configura `DOCKER_DB_PORTS="3307:3306"`: a porta `3307` do Mac
encaminha conexões para a porta `3306` do container. Isso permite manter outro
MySQL publicado na porta `3306` do Mac.

| Origem | Host | Porta |
| --- | --- | --- |
| DBeaver ou outro cliente no Mac: Experiments | `127.0.0.1` | `3307` |
| API dentro deste Compose: Experiments | `mysql-service` | `3306` |

A API usa o nome do serviço na rede Docker e não depende da porta publicada
no Mac. Dentro de um container, `127.0.0.1` aponta para o próprio container.

No OrbStack, também é possível conectar diretamente ao IP do container na
porta `3306`. Esse acesso não passa pelo mapeamento de portas do Mac. Como o IP
pode mudar ao recriar o container, prefira o endereço local da tabela no DBeaver.

Depois de alterar o mapeamento no `.env`, aplique apenas ao MySQL:

```bash
docker compose up -d --no-deps mysql-service
```

## Projetos relacionados

- `query-fragments`: composição de consultas SQL.
- `easy-pdf-generator`: geração de documentos PDF.

## Status

Projeto experimental em evolução. As abordagens presentes neste repositório representam estudos e possibilidades.

# Clean Architecture: Product

Implementação baseada no [template do curso Full Cycle](https://github.com/devfullcycle/fc-clean-architecture). Os casos de uso de Product seguem a estrutura de Customer e oferecem criação, busca por ID, listagem e atualização, com DTOs de entrada e saída.

Product delega a validação de ID, nome e preço ao `ProductYupValidator`, criado por `ProductValidatorFactory`. Os erros são acumulados em `notification`, sem lançar exceções na entidade. A cada validação a notificação reflete o estado atual do produto. Os casos de uso, a fábrica, o serviço e o repositório reportam produtos inválidos com `NotificationError` antes de tratá-los como válidos.

## Executar a API

Após instalar as dependências com `npm ci`, inicie o servidor:

```bash
npm run dev
```

O servidor usa a porta 3000 por padrão (configurável pela variável `PORT`). Para listar os produtos:

```bash
curl http://localhost:3000/product
```

A resposta JSON tem o formato `{"products":[{"id":"...","name":"...","price":10}]}`. O banco SQLite usado pela API fica em memória: começa vazio e os dados são perdidos ao reiniciar o servidor. Esta API não oferece cadastro de produtos por HTTP.

## Executar os testes

É necessário ter Node.js e npm instalados. Na raiz do projeto:

```bash
npm ci
npm test -- --runInBand
```

O comando verifica os tipos TypeScript e executa toda a suíte. Cada caso de uso de Product possui testes de unidade com repositório simulado e testes de integração com SQLite em memória; não é necessário configurar um banco externo.

Para executar especificamente o teste E2E da listagem:

```bash
npx jest src/infrastructure/api/__tests__/product.e2e.spec.ts --runInBand
```

Para executar apenas os testes de Product e medir a cobertura dos quatro casos de uso:

```bash
npx jest src/usecase/product --runInBand --coverage --coverageProvider=babel --collectCoverageFrom='src/usecase/product/**/*.usecase.ts'
```

O relatório mede os arquivos de implementação dos casos de uso, não a cobertura do projeto inteiro.

# Clean Architecture: Product

Implementação baseada no [template do curso Full Cycle](https://github.com/devfullcycle/fc-clean-architecture). Os casos de uso de Product seguem a estrutura de Customer e oferecem criação, busca por ID, listagem e atualização, com DTOs de entrada e saída.

## Executar os testes

É necessário ter Node.js e npm instalados. Na raiz do projeto:

```bash
npm ci
npm test -- --runInBand
```

O comando verifica os tipos TypeScript e executa toda a suíte. Cada caso de uso de Product possui testes de unidade com repositório simulado e testes de integração com SQLite em memória; não é necessário configurar um banco externo.

Para executar apenas os testes de Product e medir a cobertura dos quatro casos de uso:

```bash
npx jest src/usecase/product --runInBand --coverage --coverageProvider=babel --collectCoverageFrom='src/usecase/product/**/*.usecase.ts'
```

O relatório mede os arquivos de implementação dos casos de uso, não a cobertura do projeto inteiro.

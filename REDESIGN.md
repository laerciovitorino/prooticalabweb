# Pró-Ótica Lab — redesign PRO-X

Implementação baseada no arquivo de referência layout_pro_x_pro_otica.pdf e no ZIP original exportado do commit `336b1adca0b3000c29f699b9c99476ac2023a9fb`.

## Executar localmente

Use uma versão do Node.js compatível com Vite 7 (20.19+ ou 22.12+).

```bash
npm ci
npm run dev
```

Validação:

```bash
npm run lint
npm run build
npm run preview
```

## Aplicar ao repositório original

1. Faça backup das alterações locais e crie uma branch de trabalho a partir de main atualizada.
2. Copie a pasta `src/` e o `index.html` deste pacote para a raiz do seu clone. O projeto mantém os arquivos e assets versionados originais. Não substitua a pasta .git.
3. Execute os comandos de instalação, lint e build acima.
4. Compare o diff, valide com o cliente e abra uma pull request para main.
5. Faça o deploy somente após aprovação.

Não houve alteração de dependências ou configuração de build. O deploy Netlify pode continuar utilizando `npm run build` e o diretório `dist`.

## Principais alterações

- Header responsivo com os dois logotipos, cinco links de navegação e login direto.
- Hero Free Form, faixa de cinco benefícios, seção de tecnologia, públicos, produtos, institucional, contato e rodapé.
- Layout baseado na referência, com gradientes, curvas SVG e paleta azul-marinho, azul tecnológico e ciano.
- `src/assets/hero-pro-x.webp` e `src/assets/free-form-pro-x.webp`: regiões fotográficas extraídas da imagem do PDF e compactadas em WebP. Sua resolução está limitada pelo material original; recomendo substituí-las por fotos originais de alta resolução, se disponíveis.
- Reaproveitamento dos logotipos oficiais e imagens de produto do ZIP original. O logotipo da Pró-Ótica permanece na cor original do projeto.
- As imagens do antigo carrossel de produtos passaram a ser exibidas em cards; os logotipos de marcas são exibidos em grade estática, sem perder conteúdo.
- Preservação do Google Tag, login SysÓticaLab, WhatsApp, Instagram, telefone, endereço e horários.
- Horário regular calculado no fuso America/Recife, com atualização a cada 30 segundos enquanto a página está aberta. Feriados não são considerados automaticamente.
- URLs centralizadas em `src/constants/links.ts`.
- CSS global em `src/index.css`, tokens do Material UI em `src/theme/theme.ts` e componentes React nas pastas existentes.

## Validação realizada

- Instalação a partir do package-lock.json, ESLint e compilação TypeScript/Vite.
- Testes Chromium local em 1440×900, 1024×768, 768×1024, 390×844 e 320×640.
- Renderização de todas as imagens, ausência de overflow horizontal e de erros JavaScript, navegação por âncoras e menu mobile; conferência do href e target do login.
- A integração externa do SysÓticaLab não foi autenticada/testada; o destino do botão foi verificado.
- O Google Tag foi bloqueado durante os testes automatizados para não contaminar métricas do cliente.

O pacote não inclui node_modules, dist ou histórico Git. Nenhum arquivo foi enviado ao GitHub ou Netlify.

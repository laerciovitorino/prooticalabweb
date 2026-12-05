# Pró-Ótica Lab — otimização de performance, SEO e HTML estático

## Aplicação do patch

Este ZIP é incremental: aplique sobre a versão **já redesenhada**, com a seção Nossas Lentes de quatro públicos. Não contém package.json, package-lock.json, dist nem node_modules, para preservar suas correções de segurança e atualizações de dependências.

1. Crie uma branch na sua cópia atual:

   ```bash
   git switch -c feature/performance-seo
   ```

2. Extraia o ZIP na raiz do projeto (ao lado do package.json), revisando o diff dos arquivos que já existem. Se houver personalizações locais recentes em um arquivo, mescle em vez de sobrescrever.

3. Rode na raiz do projeto:

   ```bash
   npm uninstall react-slick slick-carousel react-scroll fast-average-color @types/react-slick @types/react-scroll
   npm pkg set "scripts.build=tsc -b && vite build && node scripts/prerender.mjs"
   npm ci
   npm audit
   npm run lint
   npm run build
   npm run preview
   ```

   O react-router-dom já foi removido por você. O build usa o Vite instalado e não requer outra dependência de produção. Verifique que o seu package.json continua com os scripts personalizados que eventualmente tenha adicionado. Se o projeto tiver novos usos das dependências acima desde a última versão analisada, não remova as respectivas bibliotecas.

4. Confira se não há mais referências a public/logo-pro-otica.png no projeto atual; se for confirmado, pode remover **somente** essa cópia duplicada. Os PNG originais em src/assets foram mantidos como originais de trabalho, e não entram no bundle quando não importados.

5. Abra o endereço exibido por npm run preview. Confira login, links, menu mobile, quatro públicos, imagens e horários. Use "Exibir código-fonte da página": dist/index.html deve conter os textos da página, além de head e scripts. O modo npm run dev continua funcionando sem pré-renderização.

6. No Netlify, mantenha o build command npm run build e o publish directory dist. O arquivo public/_headers é copiado automaticamente para dist; não substitua outras regras personalizadas de hospedagem sem revisar. Faça deploy de preview antes de publicar. A geração estática é automática a cada build; não é necessário servidor Node.js em produção.

## Fases

- Fase 1 — sete imagens WebP redimensionadas e comprimidas, reaproveitamento do logotipo, priorização da imagem principal, decodificação assíncrona e tamanhos das imagens, limpeza de dependências não usadas e cache de arquivos com hash.
- Fase 2 — title, description, canonical, favicon, Open Graph, Twitter Card, imagem social, dados estruturados LocalBusiness, robots.txt e sitemap.xml.
- Fase 3 — renderização estática no build e hidratação React no navegador; estados iniciais determinísticos para a data e os horários, sem servidor SSR em produção.

## Após o deploy

- Valide a descrição, endereço, telefone, horários regulares, regiões servidas e imagem social com o cliente.
- Confirme respostas HTTP 200 para /, /robots.txt e /sitemap.xml, e as políticas de cache dos arquivos /assets/.
- Rode PageSpeed Insights mobile e desktop em https://pagespeed.web.dev/ e compare as métricas, lembrando de distinguir testes de laboratório de dados reais.
- No Search Console, envie https://prooticalab.com.br/sitemap.xml e solicite inspeção/indexação da URL principal.
- Valide os dados estruturados no Rich Results Test e, se aplicável, no Schema Markup Validator.
- Acompanhe Core Web Vitals e indexação. Não há garantia de posição no Google.
- O Google tag existente foi preservado; o comportamento e consentimento da tag dependem da configuração já em uso pelo cliente.

O patch foi testado em uma cópia de trabalho local anterior à atualização de dependências feita pelo desenvolvedor. A instalação e o build com o lockfile atual são verificações necessárias antes de publicar.

# Titans Combat

Sistema de gestão para CTs de artes marciais, nascido para o **Titans Combat** (Muay Thai): site público, painel da academia, app do aluno (iPhone e Android) e API.

> 🚧 Em construção. Este é o esqueleto inicial do repositório.

## O que vai ter

- **Fase 1 (MVP):** cadastro de academias, alunos e planos; controle de mensalidades; grade de horários; check-in por QR code; site público com aula experimental; login e papéis (aluno, professor, admin).
- **Fase 2:** app do aluno com frequência, pagamentos e avisos; carteirinha digital; sequência de treinos e conquistas; notificações; graduação (prajied); painel com indicadores.
- **Fase 3:** pagamento pelo app, biblioteca de técnicas, eventos, loja.

O sistema é **multi-tenant**: várias academias usam a mesma instalação, e cada uma enxerga apenas os próprios dados.

## Estrutura

Monorepo com pnpm workspaces + Turborepo.

```
apps/
  web/      site público + painel da academia (Next.js)
  mobile/   app do aluno (Expo / React Native)
  api/      API (NestJS + Prisma + Postgres)
packages/   tipos, validações e cliente da API compartilhados
```

## Rodando

Requisitos: Node 20+ e pnpm 9.

```bash
pnpm install
pnpm dev
```

## Segurança

Dados de alunos ficam somente no banco; segredos somente em `.env` (nunca no git). Encontrou uma vulnerabilidade? Por favor, avise em privado antes de abrir uma issue pública.

## Licença

[GNU AGPL v3](./LICENSE). Você pode usar, estudar e modificar o código; quem oferecer o sistema como serviço precisa disponibilizar o código das suas modificações.

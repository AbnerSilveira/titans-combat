# @titans/mobile

App do Titans Combat (Expo SDK 58 + Expo Router), iPhone e Android.

> **Fase atual: protótipo.** Os dados vêm de `src/mocks/` e vivem só na memória.
> Quando a API existir, os `services/` de cada módulo passam a chamá-la e `src/mocks/` sai.

## Rodar

Na raiz do monorepo:

```bash
pnpm install
pnpm mobile        # sobe o Metro; leia o QR code com o app Expo Go no celular
```

O celular e o PC precisam estar na mesma rede Wi-Fi.

## Checagens

```bash
pnpm --filter @titans/mobile typecheck
pnpm --filter @titans/mobile lint
```

## Estrutura

- `src/app/`: só as rotas (Expo Router). Cada arquivo reexporta uma página de `modules/`.
- `src/modules/<modulo>/`: `services` (dados), `hooks` (TanStack Query), `components`, `pages`.
- `src/components/`: componentes usados por mais de um módulo.
- Tipos e validações (Zod) ficam em `packages/shared`, pra API e site usarem os mesmos.

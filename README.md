# BERN OKULEKA Storefront

Storefront Next.js 15 com App Router, TypeScript e Tailwind CSS.

## Segurança

Leia `SECURITY.md` antes de integrar Medusa, pagamentos, env vars ou APIs externas. Regra principal: tudo que roda no browser é público; segredos e comunicação privilegiada devem ficar no Medusa/backend ou em rotas server-side.

## Fontes locais

O storefront esta preparado para usar fonte local em producao, sem chamadas externas para Google Fonts ou CDNs.

Os arquivos WOFF2 devem ser colocados em `app/fonts/`. O guia de ativacao esta em `docs/local-fonts.md`.

## Cloudflare Turnstile

O projeto já está preparado para Turnstile em modo não bloqueante por padrão.

Configure:

```env
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
TURNSTILE_ENFORCEMENT_MODE=observe
TURNSTILE_EDGE_ENFORCEMENT_MODE=observe
TURNSTILE_PROTECTED_PREFIXES=/checkout,/conta,/carrinho,/wishlist,/api
TURNSTILE_PUBLIC_PREFIXES=
TRUSTED_TRAFFIC_IPS=
TRUSTED_TRAFFIC_USER_AGENTS=
INTERNAL_TRAFFIC_SECRET=
```

Modos:

- `observe`: valida quando possível, mas não bloqueia tráfego legítimo quando as chaves, token ou Cloudflare estiverem indisponíveis.
- `strict`: bloqueia quando o token estiver ausente ou inválido.

Integrações atuais:

- Login/cadastro/recuperação de senha.
- Confirmação de pedido no checkout.

A validação server-side fica em `/api/security/turnstile`, usando o endpoint Siteverify da Cloudflare. Conforme a documentação oficial, o widget client-side gera o token, mas a validação final deve acontecer no servidor.

### Modo invisível

O widget está configurado como invisível e automático (`size: "invisible"`, `appearance: "interaction-only"`). O utilizador não precisa interagir com captcha em fluxos normais.

### Proteção de caminhos

O middleware protege prefixos configurados em `TURNSTILE_PROTECTED_PREFIXES`. Por padrão ele opera em `observe`, para não bloquear tráfego legítimo da loja, Medusa ou integrações enquanto a allowlist não estiver completa.

Para produção com bloqueio:

1. Configure `TRUSTED_TRAFFIC_IPS` para IPs internos/serviços confiáveis.
2. Configure `INTERNAL_TRAFFIC_SECRET` para chamadas server-to-server com header `x-internal-traffic-secret`.
3. Configure `TRUSTED_TRAFFIC_USER_AGENTS` apenas para integrações controladas.
4. Mude `TURNSTILE_EDGE_ENFORCEMENT_MODE=strict`.

Turnstile protege ações de navegador; a abertura/fecho global de caminhos deve ser combinada com Cloudflare WAF, Access/Zero Trust, regras de firewall e allowlists no edge.

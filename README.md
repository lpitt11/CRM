# Fluxo — SaaS de Gestão Financeira

Projeto base em Next.js App Router + TypeScript + Tailwind + Supabase.

## Rodar
1. Instale Node.js 20+.
2. Copie `.env.example` para `.env.local` e preencha as credenciais do Supabase.
3. Rode `npm install`.
4. Rode `npm run dev`.
5. Abra `http://localhost:3000`.

## Observação
A interface já funciona com dados demonstrativos. Para produção, conecte as páginas às tabelas do Supabase e habilite RLS. O endpoint `/api/ai-parse` é propositalmente simulado para futura integração com um provedor de IA.

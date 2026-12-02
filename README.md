# Blu Kat List

Site estático (HTML + CSS + JavaScript) com Firebase para login e banco de dados.
Hospedagem gratuita no GitHub Pages.

## Arquivos

| Arquivo | Função |
|---|---|
| `index.html` | Página inicial |
| `lista.html` | Lista com abas LDB / LIDB / CDB |
| `login.html` | Login, cadastro, Google, GitHub e convidado |
| `enviar.html` | Envio de level para análise |
| `mod.html` | Painel dos moderadores |
| `common.js` | Código compartilhado (topo, Firebase, utilidades) |
| `firebase-config.js` | Sua configuração do Firebase |
| `firestore.rules` | Regras de segurança do banco |
| `levels.json` | Lista de exemplo, usada enquanto o Firebase não está configurado |

## 1. Testar sem Firebase

Abra a pasta no VS Code e use a extensão **Live Server** (abrir o arquivo direto no
navegador não funciona, por causa dos módulos JS). A lista mostrará o `levels.json`.

## 2. Publicar no GitHub Pages

1. Crie um repositório público no GitHub e envie todos os arquivos.
2. Vá em **Settings → Pages → Deploy from a branch → main / (root)**.
3. O site ficará em `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.

## 3. Ativar login e banco (Firebase)

1. Em https://console.firebase.google.com crie um projeto.
2. **Authentication → Sign-in method**: ative *E-mail/senha*, *Google* e *GitHub*
   (o GitHub pede um Client ID e Secret de um OAuth App criado nas configurações do GitHub).
3. **Authentication → Settings → Authorized domains**: adicione `SEU-USUARIO.github.io`.
4. **Firestore Database**: crie o banco e, na aba *Regras*, cole o conteúdo de `firestore.rules`.
5. **Configurações do projeto → Seus apps → Web**: registre um app e copie a configuração
   para `firebase-config.js`.

## 4. Criar o primeiro moderador

1. Crie sua conta pelo site.
2. No Firebase, em *Authentication → Users*, copie o seu **UID**.
3. No Firestore, crie a coleção `admins` com um documento cujo **ID é o seu UID**
   (pode ter qualquer campo, ex.: `ativo: true`).

## 5. Usar a lista

- Os levels enviados aparecem em **Painel Mod** para aprovar ou rejeitar.
- Ao aprovar, defina a posição. Para inserir entre o #2 e o #3, use `2.5`.
- A chave do Firebase em `firebase-config.js` pode ficar pública: quem protege os
  dados são as regras do `firestore.rules`.

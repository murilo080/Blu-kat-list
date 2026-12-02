// Cole aqui a configuração do seu projeto Firebase
// (Console Firebase → Configurações do projeto → Seus apps → App da Web).
// Enquanto estiver "COLE_AQUI", o site funciona só no modo leitura usando levels.json.
export const firebaseConfig = {
  apiKey: "COLE_AQUI",
  authDomain: "SEU-PROJETO.firebaseapp.com",
  projectId: "SEU-PROJETO",
  appId: "SEU_APP_ID"
};

export const FIREBASE_ATIVO = firebaseConfig.apiKey !== "COLE_AQUI";

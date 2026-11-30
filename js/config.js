/*
 * Réglages du site Ostiro RP.
 * Remplis les liens ici : le site les applique tout seul sur toutes les pages.
 * Un champ laissé vide garde le lien par défaut (le Discord principal).
 */
window.OSTIRO = {
  // Invitation Discord principale
  discord: "https://discord.gg/ostirorp",

  // Lien du bouton "Jouer" (ex. "fivem://connect/cfx.re/join/abc123"). Vide = Discord.
  connect: "",

  // Code cfx.re du serveur (ex. "abc123") pour afficher le nombre de joueurs en ligne. Vide = rien n'est affiché.
  cfxCode: "",

  // Liens vers le règlement complet (Discord, Google Docs...). Vide = Discord.
  rules: { legal: "", illegal: "" },

  // Formulaire de candidature staff. Vide = Discord.
  staffForm: "",

  // Discord de chaque entreprise / organisation. Vide = Discord principal.
  companies: {
    "lspd": "",
    "ems": "",
    "bennys": "",
    "premium-deluxe": "",
    "vice-city-club": "",
    "leonida-transport": "",
    "zoe-pound": "",
    "vice-city-kings": "",
    "cartel-leonida": ""
  }
};

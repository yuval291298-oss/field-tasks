// הגדרות האתר. ממלאים כאן את הפרטים מ-Firebase ומ-ArcGIS.
// כל הערכים כאן גלויים לכל מי שפותח את האתר, וזה תקין: ההגנה על הנתונים היא בכללי האבטחה של Firebase.
export default {
  // מ-Firebase: Project settings > Your apps > firebaseConfig. מדביקים כאן את התוכן שבין הסוגריים המסולסלים.
  firebase: {
    apiKey: "AIzaSyD4JARRObSPjh5X_ejRiVKrxn2-vfrsHI8",
    authDomain: "field-tasks-e12ea.firebaseapp.com",
    projectId: "field-tasks-e12ea",
    storageBucket: "field-tasks-e12ea.firebasestorage.app",
    messagingSenderId: "180203218402",
    appId: "1:180203218402:web:c05a2c606dccf8eef005bb"
  },
  // מפתח המפה מ-ArcGIS Location Platform (הרשאת Basemaps בלבד). ריק = מפה בלי לוויין.
  arcgisKey: "AAPTaW5FOCu2XNz9tnYEBx3pA_Q..7QpC-36IYN1ARoj63lD8hljkdT3h5XZQNpfr1wTNxdNP5pNJnYQyOIVisvoqobwACvq3qtoDqVJQQ2-afhI3J3f1MeU2PLb6WeMoULzgYHtcebkqC9YnnlmskBaHk1pGpZrrBE6IXrIdlatEtaYXRv7X6zqh8BxMQpcxx_gBFbbxC28JwELfmM3i3YgmoqawbyZkRDMvOG1TCQiJVwbAPga-4N3txwk4N_EkgFwISLqeH15LMB7j-gPxcm6TqPPhmg..AT1_yxCl5Sir",
  // מפתח האתר (site key) של reCAPTCHA Enterprise (Fraud Defense), בשביל התרגום. ריק = התרגום לא יעבוד.
  recaptchaSiteKey: "6Ld420ouAAAAAJuT6bjFw_ueYzwSiHj2b9GmbWE9"
};

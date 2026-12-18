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
  arcgisKey: "",
  // מפתח האתר (site key) של reCAPTCHA v3, בשביל התרגום. ריק = התרגום לא יעבוד.
  recaptchaSiteKey: "6Ld420ouAAAAAJuT6bjFw_ueYzwSiHj2b9GmbWE9"
};

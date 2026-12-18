// הגדרות האתר. ממלאים כאן את הפרטים מ-Firebase ומ-ArcGIS.
// כל הערכים כאן גלויים לכל מי שפותח את האתר, וזה תקין: ההגנה על הנתונים היא בכללי האבטחה של Firebase.
export default {
  // מ-Firebase: Project settings > Your apps > firebaseConfig. מדביקים כאן את התוכן שבין הסוגריים המסולסלים.
  firebase: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  },
  // מפתח המפה מ-ArcGIS Location Platform (הרשאת Basemaps בלבד). ריק = מפה בלי לוויין.
  arcgisKey: "",
  // מפתח האתר (site key) של reCAPTCHA v3, בשביל התרגום. ריק = התרגום לא יעבוד.
  recaptchaSiteKey: ""
};

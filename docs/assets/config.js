// Public config. The anon key is meant to be public; Row Level Security protects the data.
window.CARBONZ_CONFIG = {
  supabaseUrl: "https://jvgcikqktmeuohvkraai.supabase.co",
  supabaseAnonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp2Z2Npa3FrdG1ldW9odmtyYWFpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyNTUzNjcsImV4cCI6MjExMjgzMTM2N30.wh3Gfx7LZu5vIjOhstoPs119HpRxYo0px9Q4bl0c_ns",
  // Turn on once the Google provider is configured in Supabase Auth.
  googleEnabled: false,
  // Fixed desktop callback. Never taken from the URL.
  desktopCallback: "carbonz://auth/callback",
};

(async function initDiscordActivity() {
  try {
    var params = new URLSearchParams(window.location.search);
    if (!params.has('frame_id')) return;
    var clientId = window.DISCORD_CLIENT_ID;
    var SDK = window.DiscordEmbeddedAppSDK && window.DiscordEmbeddedAppSDK.DiscordSDK;
    if (!SDK) {
      console.error('Discord Activity: SDK not loaded');
      return;
    }
    var sdk = new SDK(clientId);
    await sdk.ready();
  } catch (err) {
    console.error('Discord Activity init failed', err);
  }
})();

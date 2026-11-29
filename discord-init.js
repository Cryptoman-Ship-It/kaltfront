// Kaltfront – Discord-Activity-Anbindung (0.14-dev). Läuft nur, wenn Discord die Seite mit frame_id lädt.
// 1) synchron: Umgebung für das Spiel bereitstellen (window.KALTFRONT_DISCORD) – das Spiel setzt danach selbst
//    patchUrlMappings und wählt den Relais-Transport (URL-Mappings siehe README).
// 2) asynchron: SDK-Handshake (ready), damit Discord die Activity als geladen anzeigt.
(function initDiscordActivity() {
  var params = new URLSearchParams(window.location.search);
  if (!params.has('frame_id')) return;
  var info = window.KALTFRONT_DISCORD = {
    active: true,
    instanceId: params.get('instance_id') || '',
    channelId: params.get('channel_id') || '',
    guildId: params.get('guild_id') || '',
    ready: false,
    sdk: null
  };
  try {
    var SDK = window.DiscordEmbeddedAppSDK && window.DiscordEmbeddedAppSDK.DiscordSDK;
    if (!SDK) { console.error('Discord Activity: SDK not loaded'); return; }
    var sdk = new SDK(window.DISCORD_CLIENT_ID);
    info.sdk = sdk;
    if (sdk.instanceId) info.instanceId = sdk.instanceId;
    sdk.ready().then(function () { info.ready = true; }, function (err) { console.error('Discord Activity ready failed', err); });
  } catch (err) {
    console.error('Discord Activity init failed', err);
  }
})();

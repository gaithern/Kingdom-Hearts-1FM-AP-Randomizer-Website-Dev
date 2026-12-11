function isTransparentBackgroundOn() {
  if (isBroadcastView) {
    return urlParameters.has("transparent");
  }
  return document.getElementById("transparent-background-checkbox").checked;
}

function setUpBroadcastView() {
  document.documentElement.classList.add("broadcast");
  applyBroadcastBackground();
  window.addEventListener("resize", scaleBroadcastToFitWindow);
}

function applyBroadcastBackground() {
  if (isTransparentBackgroundOn()) {
    document.documentElement.classList.add("transparent-background");
  } else {
    document.documentElement.classList.remove("transparent-background");
  }
}

function scaleBroadcastToFitWindow() {
  if (!isBroadcastView) {
    return;
  }
  const main = document.getElementById("tracker");
  main.style.zoom = "1";
  const widthScale = window.innerWidth / main.offsetWidth;
  const heightScale = window.innerHeight / main.offsetHeight;
  const scale = Math.min(widthScale, heightScale);
  main.style.zoom = String(scale);
}

function makeBroadcastAddress() {
  const pageAddress = window.location.href.split("?")[0].split("#")[0];
  let broadcastAddress = pageAddress + "?broadcast";
  broadcastAddress += "&source=" + encodeURIComponent(getConnectionSource());
  if (getConnectionSource() === "room") {
    broadcastAddress += "&room=" + encodeURIComponent(getRoomAddress());
    broadcastAddress += "&slot=" + encodeURIComponent(getRoomSlotName());
    if (getRoomPassword() !== "") {
      broadcastAddress += "&password=" + encodeURIComponent(getRoomPassword());
    }
  } else {
    broadcastAddress += "&api=" + encodeURIComponent(getApiAddress());
  }
  if (isTransparentBackgroundOn()) {
    broadcastAddress += "&transparent";
  }
  return broadcastAddress;
}

function openBroadcastView() {
  const broadcastAddress = makeBroadcastAddress();
  const windowSize = trackerConfig.broadcastWindowSize;
  window.open(broadcastAddress, "_blank", "width=" + windowSize.width + ",height=" + windowSize.height);
}

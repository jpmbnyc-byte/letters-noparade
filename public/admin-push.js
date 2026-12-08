(async () => {
  const panel = document.getElementById("order-notifications");
  const status = document.getElementById("push-status");
  const enable = document.getElementById("push-enable");
  const test = document.getElementById("push-test");
  const disable = document.getElementById("push-disable");
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (ios && !(navigator.standalone || matchMedia("(display-mode: standalone)").matches)) {
    status.textContent = "In Safari, tap Share, then Add to Home Screen. Open Orders from the new icon to enable notifications.";
    return;
  }
  if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) {
    status.textContent = "Phone notifications aren’t supported in this browser.";
    return;
  }

  let subscription;
  async function update(body) {
    const response = await fetch("/admin/push", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || "Couldn’t update notifications. Try again.");
  }
  function display(message) {
    status.textContent = message || (subscription
      ? "Paid order alerts are enabled on this device."
      : "Get an alert here whenever an order is paid.");
    enable.hidden = !!subscription;
    test.hidden = disable.hidden = !subscription;
  }
  function action(button, run) {
    button.addEventListener("click", async () => {
      const buttons = [enable, test, disable];
      for (const item of buttons) item.disabled = true;
      try {
        await run();
      } catch (error) {
        display(error.message || "Couldn’t update notifications. Try again.");
      } finally {
        for (const item of buttons) item.disabled = false;
      }
    });
  }

  try {
    await navigator.serviceWorker.register("/admin-sw.js", { scope: "/admin" });
    const registration = await navigator.serviceWorker.ready;
    subscription = await registration.pushManager.getSubscription();
    display();

    action(enable, async () => {
      if (await Notification.requestPermission() !== "granted") {
        display("Allow notifications for Orders in your device settings, then try again.");
        return;
      }
      const key = panel.dataset.key.replace(/-/g, "+").replace(/_/g, "/");
      const applicationServerKey = Uint8Array.from(atob(key.padEnd(Math.ceil(key.length / 4) * 4, "=")), char => char.charCodeAt(0));
      const created = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey });
      try {
        await update({ action: "subscribe", subscription: created.toJSON() });
      } catch (error) {
        await created.unsubscribe().catch(() => {});
        throw error;
      }
      subscription = created;
      display();
    });
    action(test, async () => {
      await update({ action: "test", endpoint: subscription.endpoint });
      display("Test sent. Check this device for a notification.");
    });
    action(disable, async () => {
      await update({ action: "unsubscribe", endpoint: subscription.endpoint });
      await subscription.unsubscribe();
      subscription = null;
      display("Paid order alerts are off on this device.");
    });
  } catch {
    status.textContent = "Couldn’t start phone notifications. Reload the dashboard and try again.";
  }
})();

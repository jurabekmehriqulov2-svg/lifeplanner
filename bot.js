
const express = require("express");
const TelegramBot = require("node-telegram-bot-api");

const app = express();
const PORT = process.env.PORT || 3000;

const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const APP_URL = "https://jurabekmehriqulov2-svg.github.io/lifeplanner/";

if (!TOKEN) {
  throw new Error("TELEGRAM_BOT_TOKEN topilmadi!");
}

const bot = new TelegramBot(TOKEN, { polling: true });

app.get("/", (req, res) => {
  res.send("LIFEPLANNER Bot is running!");
});

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    "Assalomu alaykum! LIFEPLANNER botiga xush kelibsiz. 🚀\n\nShaxsiy hayotingizni tartibga solishni boshlang.",
    {
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: "📱 LIFEPLANNERni ochish",
              web_app: { url: APP_URL }
            }
          ]
        ]
      }
    }
  );
});

app.listen(PORT, () => {
  console.log(`Server ${PORT} portda ishga tushdi`);
});

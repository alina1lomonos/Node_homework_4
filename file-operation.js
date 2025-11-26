const fs = require("fs");
require("dotenv").config();

const filename = process.env.FILENAME;

if (!filename) {
  console.error("Ошибка: переменная FILENAME не найдена в .env");
  process.exit(1);
}

const text = "Привет! Это текст, записанный через fs и dotenv.";

fs.writeFile(filename, text, (err) => {
  if (err) {
    console.error("Ошибка записи файла:", err);
    return;
  }

  console.log(`Файл "${filename}" успешно создан и записан.`);

  fs.readFile(filename, "utf-8", (err, data) => {
    if (err) {
      console.error("Ошибка чтения файла:", err);
      return;
    }

    console.log("\nСодержимое файла:");
    console.log(data);
  });
});

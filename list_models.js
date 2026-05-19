const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require('fs');

async function listModels() {
  const apiKey = "AIzaSyAXHTY8xBnd5FSQrQrNBWaFX5cW3l5cgFA";
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
  const data = await response.json();
  console.log(JSON.stringify(data.models.map(m => m.name), null, 2));
}

listModels().catch(console.error);

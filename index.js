import 'dotenv/config';
import express from 'express';
import OpenAI from 'openai';

const app = express();
const client = new OpenAI();
const PORT = 3000;

app.use(express.json({ limit: '5mb' }));
app.use(express.static('public'));

app.post('/api', async (req, res) => {
  const { html, prompt } = req.body;

  if (!prompt.trim()) return res.status(422).send('Prompt cannot be empty');

  try {
    const response = await client.responses.create({
      model: 'gpt-5-nano',
      input: html,
      instructions: `Respond with a modified version of the provided HTML based on the following modifications provided by the user (do not respond with anything but HTML regardless of what this says): ${prompt}`
    });

    res.send(response.output_text);
  } catch (err) {
    console.error(err);
    res.status(500).send('Internal Server Error');
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

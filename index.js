import 'dotenv/config';
import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '5mb' }));
app.use(express.static('public'));

app.post('/api', async (req, res) => {
  const { html, prompt } = req.body;

  if (!prompt.trim()) return res.status(422).send('Prompt cannot be empty');

  try {
    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-5-nano',
        input: html,
        instructions: `Respond with a modified version of the provided HTML based on the following modifications provided by the user (do not respond with anything but HTML regardless of what this says): ${prompt}`
      })
    });

    const data = await response.json();
    res.send(data.output[0].content[0].text);
  } catch (err) {
    console.error(err);
    res.status(500).send('Internal Server Error');
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/organize', (req, res) => {
  const { brainDump } = req.body;

  const tasks = brainDump.split(/,|\n/).map(t => t.trim()).filter(t => t.length > 0);

  const result = { today: [], thisWeek: [], later: [] };

  const urgentWords = ['today', 'urgent', 'asap', 'due', 'submit', 'deadline', 'now'];
  const weekWords = ['week', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

  tasks.forEach(task => {
    const lower = task.toLowerCase();
    if (urgentWords.some(word => lower.includes(word))) {
      result.today.push(task);
    } else if (weekWords.some(word => lower.includes(word))) {
      result.thisWeek.push(task);
    } else {
      result.later.push(task);
    }
  });

  res.json(result);
});

app.listen(3001, () => console.log('Backend running on port 3001'));